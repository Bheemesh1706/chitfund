import { isAllowedDirectionsUrl } from '@/lib/directions-url'

export type ContentPolicyTarget = 'preview' | 'production'
export type ContentPolicyCandidate = {
  collection: string
  stableKey: string
  data: Record<string, unknown>
  linkedMedia?: ContentPolicyCandidate[]
}
export type ContentPolicyIssue = { stableKey: string; code: string }

const REGULATED_COLLECTIONS = new Set(['legal-documents'])
const PLACEHOLDER_PATTERN = /\[\[PLACEHOLDER:[^\]]+\]\]/i
/** Legal drafts mark unknown facts as [[CA to confirm: ...]] or [[Owner to confirm: ...]]; none may reach production. */
const CONFIRMATION_MARKER_PATTERN = /\[\[(?:CA|Owner) to confirm:[^\]]*\]\]/i
const INVALID_CONTACT_OR_ACTION = /^(?:tel:|mailto:|https?:\/\/|maps:)/i
const PREVIEW_LABEL_PATTERN = /(?:sample|preview|மாதிரி|முன்னோட்டம்)/i

function stringLeaves(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(stringLeaves)
  if (value && typeof value === 'object') return Object.values(value as Record<string, unknown>).flatMap(stringLeaves)
  return []
}
/** Leaves minus the one purpose-built, host-validated `directionsUrl` field (also when nested in a populated relation). */
function leavesWithoutApprovedDirections(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(leavesWithoutApprovedDirections)
  if (value && typeof value === 'object') return Object.entries(value as Record<string, unknown>).flatMap(([key, entry]) => key === 'directionsUrl' && isAllowedDirectionsUrl(entry) ? [] : leavesWithoutApprovedDirections(entry))
  return []
}
function hasTamil(value: unknown): boolean { return stringLeaves(value).some((entry) => /[\u0B80-\u0BFF]/.test(entry)) }
function hasVisiblePreviewLabel(data: Record<string, unknown>): boolean {
  const visibleValues = ['previewLabel', 'title', 'description', 'blocks', 'summary', 'answer', 'body', 'caption', 'alt', 'name', 'publicVenueLabel', 'correctionText']
  return visibleValues.some((key) => stringLeaves(data[key]).some((entry) => PREVIEW_LABEL_PATTERN.test(entry)))
}
function issuesFor(candidate: ContentPolicyCandidate, target: ContentPolicyTarget, now: Date): ContentPolicyIssue[] {
  const { data, stableKey } = candidate
  const leaves = stringLeaves(data)
  const issue = (code: string): ContentPolicyIssue => ({ stableKey, code })
  const issues: ContentPolicyIssue[] = []
  if (!stableKey.trim()) issues.push(issue('stable-key-missing'))
  if (leaves.some((value) => PLACEHOLDER_PATTERN.test(value))) issues.push(issue('placeholder-token'))
  if (target === 'production' && leaves.some((value) => CONFIRMATION_MARKER_PATTERN.test(value))) issues.push(issue('unresolved-confirmation-marker'))
  if (leavesWithoutApprovedDirections(data).some((value) => INVALID_CONTACT_OR_ACTION.test(value))) issues.push(issue('unverified-contact-or-action-url'))
  if (target === 'production' && !data.owner) issues.push(issue('owner-missing'))
  if (target === 'production' && !data.sourceReference) issues.push(issue('source-reference-missing'))
  if (target === 'production' && (!data.publisherApproval || data.publisherApproval === 'pending')) issues.push(issue('publisher-approval-missing'))
  const expiry = typeof data.expiresAt === 'string' ? new Date(data.expiresAt) : undefined
  if (target === 'production' && expiry && !Number.isNaN(expiry.getTime()) && expiry <= now) issues.push(issue('verification-expired'))
  if (target === 'production' && REGULATED_COLLECTIONS.has(candidate.collection) && (!hasTamil(data) || data.tamilReviewStatus !== 'approved')) issues.push(issue('regulated-tamil-unapproved'))
  if (target === 'production' && data.isMock === true) issues.push(issue('mock-content'))
  if (target === 'production' && data.publicationTarget !== 'production') issues.push(issue('publication-target-not-production'))
  if (target === 'preview' && data.approvedForPreview !== true) issues.push(issue('preview-approval-missing'))
  if (target === 'preview' && !hasVisiblePreviewLabel(data)) issues.push(issue('preview-label-missing'))
  return issues
}

export function checkContentPolicy(candidates: ContentPolicyCandidate[], target: ContentPolicyTarget, now = new Date()): ContentPolicyIssue[] {
  return candidates.flatMap((candidate) => [...issuesFor(candidate, target, now), ...(candidate.linkedMedia ?? []).flatMap((media) => issuesFor(media, target, now))])
}

export function assertContentPolicy(candidates: ContentPolicyCandidate[], target: ContentPolicyTarget, now = new Date()): void {
  const issues = checkContentPolicy(candidates, target, now)
  if (issues.length) throw new Error(`Content policy failed: ${issues.map((issue) => `${issue.stableKey}:${issue.code}`).join(', ')}`)
}
