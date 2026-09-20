import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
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
