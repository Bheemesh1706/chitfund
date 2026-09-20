import type { CollectionConfig } from 'payload'
import { hasRole } from '@/access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  access: {
    create: ({ req }) => hasRole(req.user, 'administrator'),
    read: ({ req }) => hasRole(req.user, 'administrator'),
    update: ({ req }) => hasRole(req.user, 'administrator'),
    delete: ({ req }) => hasRole(req.user, 'administrator'),
  },
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['content_editor'],
      options: [
        'administrator',
        'content_editor',
        'auction_editor',
        'reviewer_publisher',
        'legal_reviewer',
      ],
    },
    { name: 'mfaConfigured', type: 'checkbox', defaultValue: false },
  ],
}
