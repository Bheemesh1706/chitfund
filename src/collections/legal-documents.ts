import type { CollectionConfig } from 'payload'
import { authenticatedStaff, legalDelete, legalWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'
export const LegalDocuments: CollectionConfig = { slug: 'legal-documents', access: { create: legalWrite, read: authenticatedStaff, update: legalWrite, delete: legalDelete }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'stableKey' }, fields: [{ name: 'kind', type: 'select', required: true, unique: true, options: ['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'] }, { name: 'title', type: 'text', required: true, localized: true }, { name: 'body', type: 'textarea', localized: true }, { name: 'documentStatus', type: 'select', required: true, defaultValue: 'pending', options: ['pending', 'approved-preview', 'published'] }, { name: 'reviewedAt', type: 'date' }, ...governanceFields] }
