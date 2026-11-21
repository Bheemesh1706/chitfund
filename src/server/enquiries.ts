import { createHash, randomUUID } from 'node:crypto'
import type { AppEnvironment } from './env'
import { encryptEnquiryPayload, type EnquiryEncryption } from './enquiry-crypto'
import { MemoryPreviewRateLimiter } from './rate-limit'

export type EnquiryInput = Record<string, unknown>
export type ValidEnquiry = { name: string; contactPreference: 'phone' | 'whatsapp'; contactNumber: string; preferredLanguage: 'en' | 'ta'; purpose: 'general' | 'plan-details' | 'auction-information' | 'other'; budget?: string; locality?: string; message?: string; planId?: string; consent: true; consentVersion: string }
export type EnquiryMode = 'preview' | 'production'
export type EnquiryWriter = { create(data: { reference: string; encryptedPayload: string; encryptionKeyId: string; planStableKey?: string; consentAt: string; mode: EnquiryMode; spamDisposition: 'accepted'; requestFingerprint: string; idempotencyKey: string }): Promise<void> }
/** Shared (database-backed) count of stored enquiries per client fingerprint, so the limit holds across processes and restarts. */
export type EnquiryHistory = { countSince(fingerprint: string, sinceIso: string): Promise<number> }
/** Owner decision 2026-11-21: per-device/IP limit. At most this many stored enquiries per fingerprint per rolling hour. */
export const ENQUIRY_SHARED_LIMIT = { count: 5, windowMs: 3_600_000 } as const
/** The public request carries a stable key, never a Payload database ID. */
export type PlanLookup = { findPublishedSamplePlan(stableKey: string): Promise<{ stableKey: string } | undefined> }
export type EnquiryAudit = { event(name: 'enquiry_rejected' | 'enquiry_sink_write_failed', reason: 'validation' | 'spam' | 'rate' | 'sink'): void }

type Validation = { value?: ValidEnquiry; errors: Record<string, string> }
const optionalText = (value: unknown, max: number) => typeof value === 'string' && value.trim() && value.trim().length <= max ? value.trim() : value === undefined || value === '' ? undefined : null
const enumValue = <T extends string>(value: unknown, allowed: readonly T[]): T | undefined => typeof value === 'string' && (allowed as readonly string[]).includes(value) ? value as T : undefined

export function validatePreviewEnquiry(input: EnquiryInput): Validation {
  const errors: Record<string, string> = {}
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  if ([...name].length < 2 || [...name].length > 80) errors.name = 'name'
  const rawNumber = typeof input.contactNumber === 'string' ? input.contactNumber.trim() : ''
  const contactNumber = rawNumber.replace(/[\s-]/g, '')
  if (!/^\+?\d{7,15}$/.test(contactNumber)) errors.contactNumber = 'contactNumber'
  const contactPreference = enumValue(input.contactPreference, ['phone', 'whatsapp'] as const)
  if (!contactPreference) errors.contactPreference = 'contactPreference'
  const preferredLanguage = enumValue(input.preferredLanguage, ['en', 'ta'] as const)
  if (!preferredLanguage) errors.preferredLanguage = 'preferredLanguage'
  const purpose = enumValue(input.purpose, ['general', 'plan-details', 'auction-information', 'other'] as const)
  if (!purpose) errors.purpose = 'purpose'
  const budget = optionalText(input.budget, 120); if (budget === null) errors.budget = 'budget'
  const locality = optionalText(input.locality, 120); if (locality === null) errors.locality = 'locality'
  const message = optionalText(input.message, 1000); if (message === null) errors.message = 'message'
  const planId = typeof input.planId === 'string' && input.planId.trim() ? input.planId.trim() : undefined
  const consentVersion = typeof input.consentVersion === 'string' && input.consentVersion.trim().length <= 80 ? input.consentVersion.trim() : ''
  if (input.consent !== true) errors.consent = 'consent'
  if (!consentVersion) errors.consentVersion = 'consentVersion'
  if (Object.keys(errors).length) return { errors }
  return { errors, value: { name, contactNumber, contactPreference: contactPreference!, preferredLanguage: preferredLanguage!, purpose: purpose!, ...(budget ? { budget } : {}), ...(locality ? { locality } : {}), ...(message ? { message } : {}), ...(planId ? { planId } : {}), consent: true, consentVersion } }
}

export function fingerprintClient(identity: string, rotatedSecret: string): string {
  return createHash('sha256').update(`${rotatedSecret}\u0000${identity.trim()}`).digest('hex')
}

/** The hidden `website` field is never shown to people; any value means an automated fill. */
const honeypotFilled = (value: unknown) => typeof value === 'string' ? value.trim() !== '' : value !== undefined && value !== null && value !== false
const validRequestId = (value: string | undefined) => Boolean(value && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value))

export type EnquiryService = ReturnType<typeof createEnquiryService>
export function createEnquiryService(deps: { appEnv: AppEnvironment; storageEnabled: boolean; fingerprintSecret: string; encryption: EnquiryEncryption; plans: PlanLookup; writer: EnquiryWriter; history?: EnquiryHistory; limiter?: MemoryPreviewRateLimiter; audit?: EnquiryAudit; now?: () => Date; reference?: () => string }) {
  const limiter = deps.limiter ?? new MemoryPreviewRateLimiter()
  const idem = new Map<string, string>()
  const now = deps.now ?? (() => new Date())
  const mode: EnquiryMode = deps.appEnv === 'production' ? 'production' : 'preview'
  const resultMode = mode === 'production' ? 'stored' : 'preview-sink'
  const reference = deps.reference ?? (() => `${mode === 'production' ? 'EQ' : 'PV'}-${randomUUID()}`)
  const audit = deps.audit ?? { event() {} }
  return {
    async submit(input: EnquiryInput, request: { clientIdentity: string; requestId?: string; submittedAt?: unknown }): Promise<{ status: 201; reference: string; mode: 'stored' | 'preview-sink' } | { status: 422; errors: Record<string, string> } | { status: 429 } | { status: 400 } | { status: 503 }> {
      if (!deps.storageEnabled) return { status: 503 }
      if (honeypotFilled(input.website) || !validRequestId(request.requestId) || typeof request.submittedAt !== 'number' || now().getTime() - request.submittedAt < 750) { audit.event('enquiry_rejected', 'spam'); return { status: 400 } }
      const fingerprint = fingerprintClient(request.clientIdentity, deps.fingerprintSecret)
      const idempotencyKey = `${fingerprint}:${request.requestId}`
      const prior = idem.get(idempotencyKey); if (prior) return { status: 201, reference: prior, mode: resultMode }
      if (!limiter.check(fingerprint).allowed) { audit.event('enquiry_rejected', 'rate'); return { status: 429 } }
      if (deps.history) {
        let stored: number
        try { stored = await deps.history.countSince(fingerprint, new Date(now().getTime() - ENQUIRY_SHARED_LIMIT.windowMs).toISOString()) } catch { audit.event('enquiry_sink_write_failed', 'sink'); return { status: 503 } }
        if (stored >= ENQUIRY_SHARED_LIMIT.count) { audit.event('enquiry_rejected', 'rate'); return { status: 429 } }
      }
      const checked = validatePreviewEnquiry(input)
      if (!checked.value) { audit.event('enquiry_rejected', 'validation'); return { status: 422, errors: checked.errors } }
      let planStableKey: string | undefined
      if (checked.value.planId) { planStableKey = (await deps.plans.findPublishedSamplePlan(checked.value.planId))?.stableKey; if (!planStableKey) return { status: 422, errors: { planId: 'planId' } } }
      const enquiryReference = reference()
      try {
        const encrypted = encryptEnquiryPayload({
          name: checked.value.name,
          contactPreference: checked.value.contactPreference,
          contactNumber: checked.value.contactNumber,
          preferredLanguage: checked.value.preferredLanguage,
          purpose: checked.value.purpose,
          ...(checked.value.budget ? { budget: checked.value.budget } : {}),
          ...(checked.value.locality ? { locality: checked.value.locality } : {}),
          ...(checked.value.message ? { message: checked.value.message } : {}),
          consentVersion: checked.value.consentVersion,
        }, deps.encryption)
        await deps.writer.create({ reference: enquiryReference, ...encrypted, ...(planStableKey ? { planStableKey } : {}), consentAt: now().toISOString(), mode, spamDisposition: 'accepted', requestFingerprint: fingerprint, idempotencyKey })
      } catch { audit.event('enquiry_sink_write_failed', 'sink'); return { status: 503 } }
      idem.set(idempotencyKey, enquiryReference)
      return { status: 201, reference: enquiryReference, mode: resultMode }
    },
  }
}
