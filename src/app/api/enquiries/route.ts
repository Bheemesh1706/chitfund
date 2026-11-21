import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { createEnquiryService } from '@/server/enquiries'
import { purgeExpiredEnquiriesBackstop } from '@/server/enquiry-retention'
import { env } from '@/server/env'
import { createPayloadPlanLookup } from '@/server/payload-plan-lookup'

function clientIdentity(headers: Headers): string {
  // Per-device/IP limiting (owner decision 2026-11-21). The first forwarded value is trusted only when the
  // hosting platform overwrites client-supplied forwarding headers; production hosting must guarantee this.
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip')?.trim() || 'unknown-client'
}

const service = createEnquiryService({
  appEnv: env.appEnv,
  storageEnabled: env.enquiryStorageEnabled,
  fingerprintSecret: env.enquiryFingerprintSecret,
  encryption: { key: env.enquiryEncryptionKey, keyId: env.enquiryEncryptionKeyId },
  plans: { async findPublishedSamplePlan(stableKey) { return createPayloadPlanLookup(await getPayloadClient() as never, env.appEnv).findPublishedSamplePlan(stableKey) } },
  writer: { async create(data) { const payload = await getPayloadClient(); await payload.create({ collection: 'enquiry-sink', data, overrideAccess: true }) } },
  history: { async countSince(fingerprint, sinceIso) { const payload = await getPayloadClient(); return (await payload.count({ collection: 'enquiry-sink', overrideAccess: true, where: { and: [{ requestFingerprint: { equals: fingerprint } }, { createdAt: { greater_than: sinceIso } }] } })).totalDocs } },
})

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try { body = await request.json() as Record<string, unknown> } catch { return NextResponse.json({ error: 'invalid_request' }, { status: 400 }) }
  const result = await service.submit(body, { clientIdentity: clientIdentity(request.headers), requestId: request.headers.get('idempotency-key') ?? undefined, submittedAt: body.submittedAt })
  if (result.status === 201) {
    // 6-month retention backstop (the scheduled `pnpm enquiries:purge` is the primary trigger); never delays or fails the response.
    void getPayloadClient().then((payload) => purgeExpiredEnquiriesBackstop(payload as never)).catch(() => undefined)
    return NextResponse.json({ reference: result.reference, mode: result.mode }, { status: 201 })
  }
  if (result.status === 422) return NextResponse.json({ errors: result.errors }, { status: 422 })
  if (result.status === 429) return NextResponse.json({ error: 'try_again_later' }, { status: 429 })
  if (result.status === 400) return NextResponse.json({ error: 'could_not_save' }, { status: 400 })
  return NextResponse.json({ error: 'temporarily_unavailable' }, { status: 503 })
}
