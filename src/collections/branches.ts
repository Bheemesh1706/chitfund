import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'
export const Branches: CollectionConfig = { slug: 'branches', access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: contentDelete }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'stableKey' }, fields: [{ name: 'name', type: 'text', required: true, localized: true }, { name: 'locality', type: 'text', required: true, localized: true }, { name: 'addressLines', type: 'array', localized: true, fields: [{ name: 'line', type: 'text', required: true }] }, { name: 'directionsStatus', type: 'select', required: true, options: ['pending', 'available'] }, { name: 'contactStatus', type: 'select', required: true, options: ['pending', 'verified'] }, ...governanceFields] }
