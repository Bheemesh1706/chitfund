import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { env } from '@/server/env'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: contentWrite,
    read: authenticatedStaff,
    update: contentWrite,
    delete: contentDelete,
  },
  versions: { drafts: true },
  hooks: { beforeChange: [governBeforeChange] },
  upload: {
    staticDir: env.localMediaDir,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  },
  fields: [
    { name: 'alt', type: 'text', required: true, localized: true },
    { name: 'caption', type: 'text', localized: true },
    {
      name: 'rightsStatus',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: ['pending', 'approved'],
    },
    { name: 'storageKey', type: 'text', admin: { readOnly: true } },
    // The S3 storage plugin (production only) adds this field and replaces any field of the same name.
    // Declaring it here keeps the database schema identical in every environment; without it the
    // migrations generated locally lacked the column and every production Media query failed.
    { name: '_objectKey', type: 'text', admin: { hidden: true, readOnly: true } },
    ...governanceFields,
  ],
}
