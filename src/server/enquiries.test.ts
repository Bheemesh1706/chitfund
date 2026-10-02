import { describe, expect, it } from 'vitest'
import { createPreviewEnquiryService, fingerprintClient, validatePreviewEnquiry } from './enquiries'
import { decryptEnquiryPayload } from './enquiry-crypto'
import { MemoryPreviewRateLimiter } from './rate-limit'

const uuid = '123e4567-e89b-42d3-a456-426614174000'
const input = { name: 'Meena Kumar', contactPreference: 'phone', contactNumber: '+91 98765 43210', preferredLanguage: 'en', purpose: 'general', consent: true, consentVersion: 'preview-v1', submittedAt: 0 }
function service(overrides: Partial<Parameters<typeof createPreviewEnquiryService>[0]> = {}) {
  const writes: unknown[] = []
  return { writes, subject: createPreviewEnquiryService({ appEnv: 'preview', sinkEnabled: true, fingerprintSecret: 'rotated', encryption: { key: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=', keyId: 'preview-test-v1' }, plans: { async findPublishedSamplePlan() { return { stableKey: 'sample-plan' } } }, writer: { async create(data) { writes.push(data) } }, now: () => new Date(1_000), reference: () => 'PV-test', ...overrides }) }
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
  it('maps spam, rate, unknown plan, sink and production to safe result classes', async () => {
    const { subject } = service({ limiter: new MemoryPreviewRateLimiter(1, 60_000, () => 1_000) })
    expect((await subject.submit({ ...input, website: 'trap' }, { clientIdentity: 'x', requestId: uuid, submittedAt: 0 })).status).toBe(400)
    expect((await subject.submit(input, { clientIdentity: 'x', requestId: uuid, submittedAt: 0 })).status).toBe(201)
    expect((await subject.submit(input, { clientIdentity: 'x', requestId: '123e4567-e89b-42d3-a456-426614174001', submittedAt: 0 })).status).toBe(429)
    const unknown = service({ plans: { async findPublishedSamplePlan() { return undefined } } }).subject
    expect(await unknown.submit({ ...input, planId: 'not-a-plan' }, { clientIdentity: 'y', requestId: uuid, submittedAt: 0 })).toEqual({ status: 422, errors: { planId: 'planId' } })
    const unavailable = service({ writer: { async create() { throw new Error('db') } } }).subject
    expect((await unavailable.submit(input, { clientIdentity: 'z', requestId: uuid, submittedAt: 0 })).status).toBe(503)
    const production = service({ appEnv: 'production', sinkEnabled: false }).subject
    expect((await production.submit(input, { clientIdentity: 'z', requestId: uuid, submittedAt: 0 })).status).toBe(503)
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
})
