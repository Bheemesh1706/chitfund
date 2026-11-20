import { auctionFreshness, INDIA_TIMEZONE, type AuctionFreshness, type AuctionStatus, type Clock } from './auction-freshness'
import type { PublicLocale } from './route-registry'
import { isPubliclyVisibleDocument } from './public-visibility'
import { env, type AppEnvironment } from './env'

export type AuctionScope = 'current' | 'upcoming' | 'overview'
export type PublicAuction = { id: string; groupReference: string; scheduledAt: string; timezone: 'Asia/Kolkata'; venueLabel?: string; status: AuctionStatus; lastUpdatedAt: string; freshness: AuctionFreshness; correction?: string; verifiedContactAvailable: boolean }
export type AuctionResult = { records: PublicAuction[]; page: number; pageSize: number; total: number; totalPages: number; appliedFilters: { group?: string; from?: string; to?: string }; generatedAt: string; availability: 'available' | 'unavailable'; invalidFilters?: string[] }
export type AuctionReader = { findAuctions(args: { locale: PublicLocale }): Promise<Record<string, unknown>[]>; findPublicGroupReferences(args: { locale: PublicLocale }): Promise<string[]> }

const statuses: readonly AuctionStatus[] = ['scheduled', 'in_progress', 'completed', 'postponed', 'cancelled']
const string = (value: unknown) => typeof value === 'string' && value.trim() ? value : undefined
const date = (value: unknown) => { const result = value instanceof Date ? value : typeof value === 'string' ? new Date(value) : new Date('invalid'); return Number.isNaN(result.getTime()) ? undefined : result }
const positive = (value: unknown, fallback: number) => typeof value === 'string' && /^\d+$/.test(value) && Number(value) > 0 ? Number(value) : fallback
const istDay = (value: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: INDIA_TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(value)

export async function listPublicAuctions(reader: AuctionReader, clock: Clock, args: { locale: PublicLocale; scope: AuctionScope; group?: string; from?: string; to?: string; page?: string; pageSize?: number }, appEnv: AppEnvironment = env.appEnv): Promise<AuctionResult> {
  const now = clock.now(); const invalidFilters: string[] = []; const unavailable = (): AuctionResult => ({ records: [], page: positive(args.page, 1), pageSize: args.pageSize === undefined ? 2 : Math.min(Math.max(args.pageSize, 1), 2), total: 0, totalPages: 0, appliedFilters: {}, generatedAt: now.toISOString(), availability: 'unavailable' })
  let groups: string[]
  try { groups = await reader.findPublicGroupReferences({ locale: args.locale }) } catch { return unavailable() }
  const from = args.from ? date(args.from) : undefined; const to = args.to ? date(args.to) : undefined
  if (args.from && !from) invalidFilters.push('from'); if (args.to && !to) invalidFilters.push('to'); if (from && to && from > to) invalidFilters.push('dateRange')
  if (args.group && !groups.includes(args.group)) invalidFilters.push('group')
  const page = positive(args.page, 1); if (args.page && page === 1 && args.page !== '1') invalidFilters.push('page')
  const pageSize = args.pageSize === undefined ? 2 : Math.min(Math.max(args.pageSize, 1), 2)
  if (invalidFilters.length) return { records: [], page, pageSize, total: 0, totalPages: 0, appliedFilters: {}, generatedAt: now.toISOString(), availability: 'available', invalidFilters }
  let rows: Record<string, unknown>[]
  try { rows = await reader.findAuctions({ locale: args.locale }) } catch { return unavailable() }
  const records = rows.flatMap((row) => serialize(row, now, appEnv)).filter((row): row is PublicAuction => Boolean(row)).filter((row) => {
    const scheduledAt = new Date(row.scheduledAt)
    if (args.group && row.groupReference !== args.group) return false
    if (from && scheduledAt < from || to && scheduledAt > to) return false
    if (args.scope === 'current') return row.freshness !== 'expired' && (row.status === 'in_progress' || (row.status === 'scheduled' && istDay(scheduledAt) === istDay(now)))
    if (args.scope === 'upcoming') return row.status === 'scheduled' && istDay(scheduledAt) > istDay(now)
    return true
  }).sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt) || a.id.localeCompare(b.id))
  const total = records.length; const totalPages = Math.ceil(total / pageSize); const slice = records.slice((page - 1) * pageSize, page * pageSize)
  return { records: slice, page, pageSize, total, totalPages, appliedFilters: { group: args.group, from: args.from, to: args.to }, generatedAt: now.toISOString(), availability: 'available' }
}

function serialize(row: Record<string, unknown>, now: Date, appEnv: AppEnvironment): PublicAuction | undefined {
  if (!isPubliclyVisibleDocument(row, appEnv)) return undefined
  const id = string(row.stableKey) ?? string(row.id); const group = row.group
  const groupReference = typeof group === 'object' && group ? string((group as Record<string, unknown>).publicReference) : string(row.groupReference)
  const scheduledAt = date(row.scheduledAt); const lastUpdatedAt = date(row.lastUpdatedAt); const status = row.status
  if (!id || !groupReference || !scheduledAt || !lastUpdatedAt || typeof status !== 'string' || !statuses.includes(status as AuctionStatus)) return undefined
  const threshold = typeof row.freshnessThresholdMinutes === 'number' && row.freshnessThresholdMinutes > 0 ? row.freshnessThresholdMinutes : 60
  const visibleUntil = date(row.publiclyVisibleUntil)
  const freshness = auctionFreshness({ scheduledAt, lastUpdatedAt, freshnessThresholdMinutes: threshold, status: status as AuctionStatus, publiclyVisibleUntil: visibleUntil }, now)
  return { id, groupReference, scheduledAt: scheduledAt.toISOString(), timezone: INDIA_TIMEZONE, venueLabel: string(row.publicVenueLabel), status: status as AuctionStatus, lastUpdatedAt: lastUpdatedAt.toISOString(), freshness, correction: (status === 'postponed' || status === 'cancelled') ? string(row.correctionText) : undefined, verifiedContactAvailable: row.verifiedContactAvailable === true }
}
