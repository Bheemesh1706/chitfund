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
    { name: 'stableKey', type: 'text', required: true, unique: true, admin: { readOnly: true } },
    { name: 'alt', type: 'text', required: true, localized: true },
    { name: 'caption', type: 'text', localized: true },
    { name: 'isMock', type: 'checkbox', defaultValue: true },
    { name: 'approvedForPreview', type: 'checkbox', defaultValue: false },
    { name: 'previewLabel', type: 'text' },
    { name: 'publicationTarget', type: 'select', required: true, defaultValue: 'preview', options: ['preview', 'production'] },
    { name: 'sourceReference', type: 'text' },
    { name: 'owner', type: 'relationship', relationTo: 'users' },
    { name: 'publisherApproval', type: 'select', required: true, defaultValue: 'pending', options: ['pending', 'approved'] },
    { name: 'expiresAt', type: 'date' },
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
