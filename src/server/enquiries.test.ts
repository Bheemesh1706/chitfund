import { describe, expect, it } from 'vitest'
import { createEnquiryService, fingerprintClient, validatePreviewEnquiry } from './enquiries'
import { decryptEnquiryPayload } from './enquiry-crypto'
import { MemoryPreviewRateLimiter } from './rate-limit'

const uuid = '123e4567-e89b-42d3-a456-426614174000'
const input = { name: 'Meena Kumar', contactPreference: 'phone', contactNumber: '+91 98765 43210', preferredLanguage: 'en', purpose: 'general', consent: true, consentVersion: 'preview-v1', submittedAt: 0 }
function service(overrides: Partial<Parameters<typeof createEnquiryService>[0]> = {}) {
  const writes: unknown[] = []
  return { writes, subject: createEnquiryService({ appEnv: 'preview', storageEnabled: true, fingerprintSecret: 'rotated', encryption: { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'preview-test-v1' }, plans: { async findPublishedSamplePlan() { return { stableKey: 'sample-plan' } } }, writer: { async create(data) { writes.push(data) } }, now: () => new Date(1_000), reference: () => 'PV-test', ...overrides }) }
}

describe('preview enquiries', () => {
  it('normalizes and validates its small allowed input shape', () => {
    expect(validatePreviewEnquiry(input).value?.contactNumber).toBe('+919876543210')
    expect(validatePreviewEnquiry({ ...input, purpose: 'other' }).value?.purpose).toBe('other')
    expect(validatePreviewEnquiry({ ...input, name: ' ' }).errors.name).toBe('name')
    expect(validatePreviewEnquiry({ ...input, preferredLanguage: 'xx' }).errors.preferredLanguage).toBe('preferredLanguage')
    expect(validatePreviewEnquiry({ ...input, purpose: 'unknown' }).errors.purpose).toBe('purpose')
  })
  it('writes only a preview record and deduplicates retries', async () => {
    const { subject, writes } = service()
    const request = { clientIdentity: '203.0.113.1', requestId: uuid, submittedAt: 0 }
    expect(await subject.submit(input, request)).toEqual({ status: 201, reference: 'PV-test', mode: 'preview-sink' })
    expect(await subject.submit(input, request)).toEqual({ status: 201, reference: 'PV-test', mode: 'preview-sink' })
    expect(writes).toHaveLength(1)
    const stored = writes[0] as { encryptedPayload: string; encryptionKeyId: string }
    expect(JSON.stringify(stored)).not.toContain('Meena Kumar')
    expect(JSON.stringify(stored)).not.toContain('+919876543210')
    expect(JSON.stringify(stored)).not.toContain('203.0.113.1')
    expect(decryptEnquiryPayload(stored.encryptedPayload, stored.encryptionKeyId, { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'preview-test-v1' })).toMatchObject({ name: 'Meena Kumar', contactNumber: '+919876543210' })
  })
  it('retains an allowed other purpose inside the encrypted preview payload', async () => {
    const { subject, writes } = service()
    expect(await subject.submit({ ...input, purpose: 'other' }, { clientIdentity: '203.0.113.5', requestId: uuid, submittedAt: 0 })).toMatchObject({ status: 201 })
    const stored = writes[0] as { encryptedPayload: string; encryptionKeyId: string }
    expect(JSON.stringify(stored)).not.toContain('"other"')
    expect(decryptEnquiryPayload(stored.encryptedPayload, stored.encryptionKeyId, { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'preview-test-v1' })).toMatchObject({ purpose: 'other' })
  })
  it('accepts a genuine interaction after the dwell threshold, rejects a rapid bot, and still deduplicates a retry', async () => {
    const { subject, writes } = service()
    const genuine = { clientIdentity: '203.0.113.2', requestId: uuid, submittedAt: 250 }
    expect(await subject.submit(input, genuine)).toMatchObject({ status: 201 })
    expect(await subject.submit(input, genuine)).toMatchObject({ status: 201 })
    expect(writes).toHaveLength(1)
    expect((await subject.submit(input, { clientIdentity: '203.0.113.3', requestId: '123e4567-e89b-42d3-a456-426614174001', submittedAt: 500 })).status).toBe(400)
  })
  it('maps spam, rate, unknown plan, sink and disabled storage to safe result classes', async () => {
    const { subject } = service({ limiter: new MemoryPreviewRateLimiter(1, 60_000, () => 1_000) })
    expect((await subject.submit({ ...input, website: 'trap' }, { clientIdentity: 'x', requestId: uuid, submittedAt: 0 })).status).toBe(400)
    expect((await subject.submit(input, { clientIdentity: 'x', requestId: uuid, submittedAt: 0 })).status).toBe(201)
    expect((await subject.submit(input, { clientIdentity: 'x', requestId: '123e4567-e89b-42d3-a456-426614174001', submittedAt: 0 })).status).toBe(429)
    const unknown = service({ plans: { async findPublishedSamplePlan() { return undefined } } }).subject
    expect(await unknown.submit({ ...input, planId: 'not-a-plan' }, { clientIdentity: 'y', requestId: uuid, submittedAt: 0 })).toEqual({ status: 422, errors: { planId: 'planId' } })
    const unavailable = service({ writer: { async create() { throw new Error('db') } } }).subject
    expect((await unavailable.submit(input, { clientIdentity: 'z', requestId: uuid, submittedAt: 0 })).status).toBe(503)
    const disabled = service({ storageEnabled: false }).subject
    expect((await disabled.submit(input, { clientIdentity: 'z', requestId: uuid, submittedAt: 0 })).status).toBe(503)
  })
  it('hashes identity with a rotated secret without returning it', () => {
    expect(fingerprintClient('client', 'a')).not.toBe(fingerprintClient('client', 'b'))
  })

  it('rejects a modified ciphertext or unavailable key identifier', async () => {
    const { subject, writes } = service()
    await subject.submit(input, { clientIdentity: '203.0.113.4', requestId: uuid, submittedAt: 0 })
    const stored = writes[0] as { encryptedPayload: string; encryptionKeyId: string }
    expect(() => decryptEnquiryPayload(`${stored.encryptedPayload}x`, stored.encryptionKeyId, { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'preview-test-v1' })).toThrow()
    expect(() => decryptEnquiryPayload(stored.encryptedPayload, stored.encryptionKeyId, { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'preview-test-v2' })).toThrow('key ID')
  })

  it('stores production enquiries (D-060) with a production mode, EQ reference and no plaintext', async () => {
    const writes: Record<string, unknown>[] = []
    const subject = createEnquiryService({ appEnv: 'production', storageEnabled: true, fingerprintSecret: 'rotated', encryption: { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'production-v1' }, plans: { async findPublishedSamplePlan() { return undefined } }, writer: { async create(data) { writes.push(data) } }, now: () => new Date(5_000) })
    const result = await subject.submit(input, { clientIdentity: '198.51.100.7', requestId: uuid, submittedAt: 0 })
    expect(result).toMatchObject({ status: 201, mode: 'stored' })
    expect((result as { reference: string }).reference).toMatch(/^EQ-/)
    expect(writes[0]).toMatchObject({ mode: 'production', encryptionKeyId: 'production-v1' })
    expect(JSON.stringify(writes[0])).not.toContain('Meena Kumar')
    expect(JSON.stringify(writes[0])).not.toContain('198.51.100.7')
  })

  it('rejects any filled honeypot value without storing, and ignores an empty one', async () => {
    const { subject, writes } = service()
    for (const website of ['https://spam.example', ' x ', 1, true]) {
      expect((await subject.submit({ ...input, website }, { clientIdentity: 'hp', requestId: uuid, submittedAt: 0 })).status).toBe(400)
    }
    expect(writes).toHaveLength(0)
    expect((await subject.submit({ ...input, website: '' }, { clientIdentity: 'hp2', requestId: uuid, submittedAt: 0 })).status).toBe(201)
  })

  it('applies the shared per-device/IP limit of 5 stored enquiries per hour from the database history', async () => {
    const queries: { fingerprint: string; sinceIso: string }[] = []
    let stored = 4
    const history = { async countSince(fingerprint: string, sinceIso: string) { queries.push({ fingerprint, sinceIso }); return stored } }
    const { subject, writes } = service({ history, now: () => new Date(7_200_000) })
    expect((await subject.submit(input, { clientIdentity: 'shared', requestId: uuid, submittedAt: 0 })).status).toBe(201)
    expect(queries[0]).toEqual({ fingerprint: fingerprintClient('shared', 'rotated'), sinceIso: new Date(3_600_000).toISOString() })
    stored = 5
    expect((await subject.submit(input, { clientIdentity: 'shared', requestId: '123e4567-e89b-42d3-a456-426614174009', submittedAt: 0 })).status).toBe(429)
    expect(writes).toHaveLength(1)
    const broken = service({ history: { async countSince() { throw new Error('db') } } }).subject
    expect((await broken.submit(input, { clientIdentity: 'shared', requestId: uuid, submittedAt: 0 })).status).toBe(503)
  })
})
