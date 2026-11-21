/**
 * Owner decision 2026-11-21 (D-058): an enquiry is deleted 6 months after it was created.
 * One rule, three triggers: the `pnpm enquiries:purge` job (scheduled in production),
 * and a throttled backstop that runs on each stored enquiry and each admin list read.
 */
export const ENQUIRY_RETENTION_MONTHS = 6
const BACKSTOP_INTERVAL_MS = 10 * 60_000

/** Calendar-month cutoff in UTC: records created strictly before this instant are expired. */
export function enquiryRetentionCutoff(now: Date): Date {
  const cutoff = new Date(now.getTime())
  const day = cutoff.getUTCDate()
  cutoff.setUTCDate(1)
  cutoff.setUTCMonth(cutoff.getUTCMonth() - ENQUIRY_RETENTION_MONTHS)
  // Clamp to the last day of the target month (e.g. 31 Aug - 6 months = 28/29 Feb).
  const lastDay = new Date(Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0)).getUTCDate()
  cutoff.setUTCDate(Math.min(day, lastDay))
  return cutoff
}

export type EnquiryPurger = {
  delete(args: { collection: 'enquiry-sink'; where: { createdAt: { less_than: string } }; overrideAccess: true }): Promise<{ docs: unknown[]; errors?: unknown[] }>
}

export async function purgeExpiredEnquiries(payload: EnquiryPurger, now: Date = new Date()): Promise<{ deleted: number; cutoff: string; failed: number }> {
  const cutoff = enquiryRetentionCutoff(now).toISOString()
  const result = await payload.delete({ collection: 'enquiry-sink', where: { createdAt: { less_than: cutoff } }, overrideAccess: true })
  return { deleted: result.docs.length, cutoff, failed: result.errors?.length ?? 0 }
}

let lastBackstop = 0
/** Best-effort, at most once per interval per process. Never throws into a request or admin read. */
export async function purgeExpiredEnquiriesBackstop(payload: EnquiryPurger, now: Date = new Date()): Promise<void> {
  if (now.getTime() - lastBackstop < BACKSTOP_INTERVAL_MS) return
  lastBackstop = now.getTime()
  try { await purgeExpiredEnquiries(payload, now) } catch { lastBackstop = 0 }
}
/** Test seam only. */
export function resetEnquiryBackstopForTests() { lastBackstop = 0 }
