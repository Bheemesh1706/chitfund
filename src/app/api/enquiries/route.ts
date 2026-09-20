import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { createPreviewEnquiryService } from '@/server/enquiries'
import { env } from '@/server/env'

function clientIdentity(headers: Headers): string {
  // This only trusts the first forwarded value when the deployment platform strips client-supplied forwarding headers.
  // Local/preview deployments must not treat this as a production-grade identity boundary.
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip')?.trim() || 'unknown-client'
}

const service = createPreviewEnquiryService({
  appEnv: env.appEnv,
  sinkEnabled: env.previewEnquirySinkEnabled,
  fingerprintSecret: env.enquiryFingerprintSecret,
  plans: { async findPublishedSamplePlan(stableKey) {
    const payload = await getPayloadClient()
    const result = await payload.find({ collection: 'plans', where: { and: [{ stableKey: { equals: stableKey } }, { _status: { equals: 'published' } }, { publisherApproval: { equals: 'approved' } }, { sampleStatus: { equals: 'sample' } }] }, limit: 1, overrideAccess: true })
    const document = result.docs[0] as { stableKey?: string } | undefined
    return document?.stableKey ? { stableKey: document.stableKey } : undefined
  } },
  writer: { async create(data) { const payload = await getPayloadClient(); await payload.create({ collection: 'enquiry-sink', data, overrideAccess: true }) } },
})

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try { body = await request.json() as Record<string, unknown> } catch { return NextResponse.json({ error: 'invalid_request' }, { status: 400 }) }
  const result = await service.submit(body, { clientIdentity: clientIdentity(request.headers), requestId: request.headers.get('idempotency-key') ?? undefined, submittedAt: body.submittedAt })
  if (result.status === 201) return NextResponse.json({ reference: result.reference, mode: result.mode }, { status: 201 })
  if (result.status === 422) return NextResponse.json({ errors: result.errors }, { status: 422 })
  if (result.status === 429) return NextResponse.json({ error: 'try_again_later' }, { status: 429 })
  if (result.status === 400) return NextResponse.json({ error: 'could_not_save' }, { status: 400 })
  return NextResponse.json({ error: 'temporarily_unavailable' }, { status: 503 })
}
