import type { Field } from 'payload'
import { hasAnyRole } from '@/access/roles'

export const PLACEHOLDER_PATTERN = /\[\[PLACEHOLDER:[^\]]+\]\]/i
const governanceFieldWrite = ({ req }: { req: { user?: unknown } }) => hasAnyRole(req.user, ['administrator', 'reviewer_publisher'])

export const governanceFields: Field[] = [
  { name: 'stableKey', type: 'text', required: true, unique: true, admin: { readOnly: true } },
  { name: 'isMock', type: 'checkbox', defaultValue: true, access: { update: governanceFieldWrite }, admin: { readOnly: true } },
  { name: 'approvedForPreview', type: 'checkbox', defaultValue: false, access: { update: governanceFieldWrite } },
  { name: 'previewLabel', type: 'text', access: { update: governanceFieldWrite } },
  { name: 'publicationTarget', type: 'select', required: true, defaultValue: 'preview', options: ['preview', 'production'], access: { update: governanceFieldWrite } },
  { name: 'sourceReference', type: 'text', access: { update: governanceFieldWrite } },
  { name: 'owner', type: 'relationship', relationTo: 'users', access: { update: governanceFieldWrite } },
  { name: 'verifiedAt', type: 'date', access: { update: governanceFieldWrite } },
  { name: 'verifiedBy', type: 'relationship', relationTo: 'users', access: { update: governanceFieldWrite } },
  { name: 'expiresAt', type: 'date', access: { update: governanceFieldWrite } },
  { name: 'tamilReviewStatus', type: 'select', required: true, defaultValue: 'pending', options: ['pending', 'approved'], access: { update: governanceFieldWrite } },
  { name: 'legalReviewStatus', type: 'select', required: true, defaultValue: 'pending', options: ['pending', 'approved'], access: { update: governanceFieldWrite } },
  { name: 'publisherApproval', type: 'select', required: true, defaultValue: 'pending', options: ['pending', 'approved'], access: { update: governanceFieldWrite } },
  { name: 'approvalNotes', type: 'textarea', access: { update: governanceFieldWrite } },
]

/** Globals have a stable Payload slug rather than a user-editable stableKey. */
export const globalGovernanceFields = governanceFields.filter((field) => 'name' in field && field.name !== 'stableKey')

export const governanceGroup: Field = {
  type: 'group',
  name: 'governance',
  admin: { condition: () => false },
  fields: governanceFields,
}
