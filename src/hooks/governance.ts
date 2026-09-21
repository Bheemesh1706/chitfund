import { hasRole, type StaffUser } from '@/access/roles'
import { PLACEHOLDER_PATTERN } from '@/fields/governance'

export type GovernedData = {
  stableKey?: string; isMock?: boolean; approvedForPreview?: boolean; publicationTarget?: 'preview' | 'production'
  sourceReference?: string; owner?: unknown; verifiedAt?: string; verifiedBy?: unknown; expiresAt?: string
  tamilReviewStatus?: 'pending' | 'approved'; legalReviewStatus?: 'pending' | 'approved'; publisherApproval?: 'pending' | 'approved'
  _status?: 'draft' | 'published'; [key: string]: unknown
}

export function containsPlaceholder(value: unknown): boolean {
  if (typeof value === 'string') return PLACEHOLDER_PATTERN.test(value)
  if (Array.isArray(value)) return value.some(containsPlaceholder)
  if (value && typeof value === 'object') return Object.values(value).some(containsPlaceholder)
  return false
}

export function publicationBlockReason(data: GovernedData, now = new Date()): string | undefined {
  if (data.publicationTarget === 'preview') return data.approvedForPreview ? undefined : 'Preview content requires approvedForPreview'
  if (data.isMock) return 'Production content cannot be mock data'
  if (containsPlaceholder(data)) return 'Production content cannot contain placeholders'
  if (!data.sourceReference || !data.owner || !data.verifiedAt || !data.verifiedBy) return 'Production content requires source, owner and verification evidence'
  if (data.expiresAt && new Date(data.expiresAt) <= now) return 'Production verification has expired'
  if (data.tamilReviewStatus !== 'approved') return 'Production content requires approved Tamil'
  if (data.legalReviewStatus !== 'approved') return 'Production content requires legal approval'
  if (data.publisherApproval !== 'approved') return 'Production content requires publisher approval'
  return undefined
}

export function assertGovernedTransition(data: GovernedData, user: StaffUser | undefined, original?: GovernedData, now = new Date()): GovernedData {
  if (original?.stableKey && data.stableKey && original.stableKey !== data.stableKey) throw new Error('stableKey is immutable')
  if (data._status !== 'published') return data
  if (!hasRole(user, 'reviewer_publisher')) throw new Error('Only a reviewer/publisher can publish')
  const reason = publicationBlockReason(data, now)
  if (reason) throw new Error(reason)
  return data
}

export const governBeforeChange = ({ data, originalDoc, req }: { data: unknown; originalDoc?: unknown; req: { user?: unknown | null } }) =>
  assertGovernedTransition(data as GovernedData, (req.user ?? undefined) as StaffUser | undefined, originalDoc as GovernedData | undefined)
