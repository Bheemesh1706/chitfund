import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { PAGE_ROUTE_KEYS } from '@/server/route-registry'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: contentDelete },
  versions: { drafts: true },
  admin: { useAsTitle: 'slug' },
  hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] },
  fields: [
    { name: 'slug', type: 'select', required: true, unique: true, options: [...PAGE_ROUTE_KEYS] },
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'contentClassification', type: 'select', required: true, options: ['education', 'trust', 'regulatory'] },
    { name: 'blocks', type: 'json', localized: true },
    { name: 'seo', type: 'group', fields: [{ name: 'title', type: 'text', localized: true }, { name: 'description', type: 'textarea', localized: true }] },
    ...governanceFields,
  ],
}
