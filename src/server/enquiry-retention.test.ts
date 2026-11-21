import { beforeEach, describe, expect, it } from 'vitest'
import { ENQUIRY_RETENTION_MONTHS, enquiryRetentionCutoff, purgeExpiredEnquiries, purgeExpiredEnquiriesBackstop, resetEnquiryBackstopForTests } from './enquiry-retention'

describe('enquiry retention (6 months after creation)', () => {
  beforeEach(() => resetEnquiryBackstopForTests())

  it('uses a 6-month window', () => { expect(ENQUIRY_RETENTION_MONTHS).toBe(6) })

  it('computes the calendar cutoff and clamps short months', () => {
    expect(enquiryRetentionCutoff(new Date('2026-11-21T10:00:00.000Z')).toISOString()).toBe('2026-05-21T10:00:00.000Z')
    expect(enquiryRetentionCutoff(new Date('2026-08-31T00:00:00.000Z')).toISOString()).toBe('2026-02-28T00:00:00.000Z')
    expect(enquiryRetentionCutoff(new Date('2027-01-15T00:00:00.000Z')).toISOString()).toBe('2026-07-15T00:00:00.000Z')
    expect(enquiryRetentionCutoff(new Date('2026-09-30T12:00:00.000Z')).toISOString()).toBe('2026-03-30T12:00:00.000Z')
  })

  it('deletes only records created before the cutoff, bypassing staff access', async () => {
    const calls: unknown[] = []
    const payload = { async delete(args: unknown) { calls.push(args); return { docs: [{}, {}], errors: [] } } }
    expect(await purgeExpiredEnquiries(payload, new Date('2026-11-21T00:00:00.000Z'))).toEqual({ deleted: 2, cutoff: '2026-05-21T00:00:00.000Z', failed: 0 })
    expect(calls).toEqual([{ collection: 'enquiry-sink', where: { createdAt: { less_than: '2026-05-21T00:00:00.000Z' } }, overrideAccess: true }])
  })

  it('reports partial failures so the scheduled job exits non-zero', async () => {
    const payload = { async delete() { return { docs: [{}], errors: [{ id: 1 }] } } }
    expect((await purgeExpiredEnquiries(payload)).failed).toBe(1)
  })

  it('runs the request-time backstop at most once per interval and never throws', async () => {
    let runs = 0
    const payload = { async delete() { runs += 1; return { docs: [] } } }
    const t0 = new Date('2026-11-21T00:00:00.000Z')
    await purgeExpiredEnquiriesBackstop(payload, t0)
    await purgeExpiredEnquiriesBackstop(payload, new Date(t0.getTime() + 60_000))
    expect(runs).toBe(1)
    await purgeExpiredEnquiriesBackstop(payload, new Date(t0.getTime() + 11 * 60_000))
    expect(runs).toBe(2)
    resetEnquiryBackstopForTests()
    await expect(purgeExpiredEnquiriesBackstop({ async delete() { throw new Error('db down') } }, t0)).resolves.toBeUndefined()
  })
})
