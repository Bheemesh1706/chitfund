import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'
export const Faqs: CollectionConfig = { slug: 'faqs', access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: contentDelete }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'stableKey' }, fields: [{ name: 'question', type: 'text', required: true, localized: true }, { name: 'answer', type: 'textarea', required: true, localized: true }, { name: 'category', type: 'text', localized: true }, { name: 'sortOrder', type: 'number', required: true, defaultValue: 0 }, ...governanceFields] }
