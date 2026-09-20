import type { GlobalConfig } from 'payload'
import { authenticatedStaff, governanceWrite } from '@/access/roles'
import { globalGovernanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicGlobalAfterChange } from '@/hooks/revalidate-global'
import { PAGE_ROUTE_KEYS } from '@/server/route-registry'

const navItem = { type: 'group' as const, fields: [
  { name: 'label', type: 'text' as const, required: true, localized: true },
  { name: 'routeKey', type: 'select' as const, required: true, options: [...PAGE_ROUTE_KEYS] },
] }

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: { read: authenticatedStaff, update: governanceWrite },
  versions: { drafts: true },
  hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicGlobalAfterChange] },
  fields: [
    { name: 'primaryItems', type: 'array', fields: navItem.fields },
    { name: 'helpItems', type: 'array', fields: navItem.fields },
    { name: 'footerItems', type: 'array', fields: navItem.fields },
    ...globalGovernanceFields,
  ],
}
