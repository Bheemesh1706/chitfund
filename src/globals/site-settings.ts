import type { GlobalConfig } from 'payload'
import { authenticatedStaff, governanceWrite } from '@/access/roles'
import { globalGovernanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicGlobalAfterChange } from '@/hooks/revalidate-global'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: authenticatedStaff, update: governanceWrite },
  versions: { drafts: true },
  hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicGlobalAfterChange] },
  fields: [
    { name: 'businessDisplayName', type: 'text', required: true, localized: true },
    { name: 'demoBanner', type: 'textarea', localized: true },
    { name: 'defaultLocale', type: 'select', required: true, defaultValue: 'en', options: ['en', 'ta'] },
    { name: 'timezone', type: 'text', required: true, defaultValue: 'Asia/Kolkata', admin: { readOnly: true } },
    { name: 'previewMode', type: 'checkbox', defaultValue: true },
    { name: 'verifiedContactStatus', type: 'select', defaultValue: 'pending', options: ['pending', 'verified'] },
    { name: 'seoDefaults', type: 'group', fields: [{ name: 'titleSuffix', type: 'text', localized: true }, { name: 'description', type: 'textarea', localized: true }] },
    ...globalGovernanceFields,
  ],
}
