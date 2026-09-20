import type { GlobalConfig } from 'payload'
import { authenticatedStaff, contentWrite } from '@/access/roles'
import { PAGE_ROUTE_KEYS } from '@/server/route-registry'

const navItem = { type: 'group' as const, fields: [
  { name: 'label', type: 'text' as const, required: true, localized: true },
  { name: 'routeKey', type: 'select' as const, required: true, options: [...PAGE_ROUTE_KEYS] },
] }

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: { read: authenticatedStaff, update: contentWrite },
  versions: { drafts: true },
  fields: [
    { name: 'primaryItems', type: 'array', fields: navItem.fields },
    { name: 'helpItems', type: 'array', fields: navItem.fields },
    { name: 'footerItems', type: 'array', fields: navItem.fields },
  ],
}
