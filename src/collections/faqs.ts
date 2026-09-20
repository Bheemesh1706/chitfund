import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
export const Faqs: CollectionConfig = { slug: 'faqs', access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: authenticatedStaff }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange] }, admin: { useAsTitle: 'stableKey' }, fields: [{ name: 'question', type: 'text', required: true, localized: true }, { name: 'answer', type: 'textarea', required: true, localized: true }, { name: 'category', type: 'text', localized: true }, { name: 'sortOrder', type: 'number', required: true, defaultValue: 0 }, ...governanceFields] }
