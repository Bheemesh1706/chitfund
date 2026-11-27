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
    // Owner-controlled switch (D-081). While off, every public page hides open-group and "call to join" invitations and shows the example/pending wording.
    { name: 'chitSanctionGranted', type: 'checkbox', defaultValue: false, admin: { description: 'Leave OFF until the Chit Funds Act, 1982 sanction is granted. While off, the public site does not invite anyone to join a group: the open-groups block, "seats available" labels and call-to-join wording are hidden. Turn ON only with the owner\'s written confirmation that sanction is granted, and update the regulatory disclosures and terms text first.' } },
    { name: 'seoDefaults', type: 'group', fields: [{ name: 'titleSuffix', type: 'text', localized: true }, { name: 'description', type: 'textarea', localized: true }] },
    ...globalGovernanceFields,
  ],
}
