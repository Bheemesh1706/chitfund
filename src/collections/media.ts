import type { CollectionConfig } from 'payload'
import { env } from '@/server/env'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: ({ req }) => Boolean(req.user),
  },
  upload: {
    staticDir: env.localMediaDir,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  },
  fields: [
    { name: 'alt', type: 'text', required: true, localized: true },
    { name: 'caption', type: 'text', localized: true },
    { name: 'isMock', type: 'checkbox', defaultValue: true },
    {
      name: 'rightsStatus',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: ['pending', 'approved'],
    },
    { name: 'storageKey', type: 'text', admin: { readOnly: true } },
  ],
}
