export type AuctionStatus = 'scheduled' | 'in_progress' | 'completed' | 'postponed' | 'cancelled'
export type AuctionFreshness = 'fresh' | 'stale' | 'expired'
export type Clock = { now(): Date }
export const INDIA_TIMEZONE = 'Asia/Kolkata'

export function auctionFreshness(record: { scheduledAt: Date; lastUpdatedAt: Date; freshnessThresholdMinutes: number; status: AuctionStatus; publiclyVisibleUntil?: Date }, now: Date): AuctionFreshness {
  if (record.publiclyVisibleUntil && record.publiclyVisibleUntil < now) return 'expired'
  if (record.status === 'scheduled' && record.scheduledAt < now) return 'expired'
  return now.getTime() - record.lastUpdatedAt.getTime() > record.freshnessThresholdMinutes * 60_000 ? 'stale' : 'fresh'
}

export function formatIndiaTime(date: Date): string { return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: INDIA_TIMEZONE }).format(date) }
