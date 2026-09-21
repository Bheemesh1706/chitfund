import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'

export const Groups: CollectionConfig = {
  slug: 'groups', access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: contentDelete }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'publicReference' },
  fields: [{ name: 'publicReference', type: 'text', required: true, unique: true }, { name: 'plan', type: 'relationship', relationTo: 'plans', required: true }, { name: 'publicStatus', type: 'select', required: true, options: ['sample', 'pending'] }, { name: 'displayAttributes', type: 'json' }, ...governanceFields],
}
