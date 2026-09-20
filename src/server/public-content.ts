import type { PageRouteKey, PublicLocale } from './route-registry'

export type ApprovalPending = { availability: 'approvalPending'; routeKey: PageRouteKey; locale: 'ta' }
export type PublicPage = { availability: 'available'; slug: PageRouteKey; title: string; description?: string; blocks: unknown; isMock: boolean; approvalStatus: 'approved-preview' | 'published' }
export type PublicSiteShell = { locale: PublicLocale; demoBanner?: string; nav: { label: string; routeKey: PageRouteKey }[]; footer: { label: string; routeKey: PageRouteKey }[]; seo: { titleSuffix?: string; description?: string } }

export type ContentReader = {
  findPage(args: { locale: PublicLocale; slug: PageRouteKey }): Promise<Record<string, unknown> | null>
  getGlobal(args: { slug: 'site-settings' | 'navigation'; locale: PublicLocale }): Promise<Record<string, unknown> | null>
}

function stringValue(value: unknown): string | undefined { return typeof value === 'string' && value.trim() ? value : undefined }
function navItems(value: unknown): { label: string; routeKey: PageRouteKey }[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return []
    const label = stringValue((item as Record<string, unknown>).label)
    const routeKey = (item as Record<string, unknown>).routeKey
    return label && typeof routeKey === 'string' ? [{ label, routeKey: routeKey as PageRouteKey }] : []
  })
}

export async function getPublishedPage(reader: ContentReader, locale: PublicLocale, slug: PageRouteKey): Promise<PublicPage | ApprovalPending | null> {
  const page = await reader.findPage({ locale, slug })
  if (!page || page._status !== 'published' || page.publisherApproval !== 'approved') return null
  const title = stringValue(page.title)
  const regulated = page.contentClassification === 'regulatory'
  if (locale === 'ta' && regulated && !title) return { availability: 'approvalPending', routeKey: slug, locale }
  if (!title) return null
  return { availability: 'available', slug, title, description: stringValue(page.description), blocks: page.blocks ?? [], isMock: page.isMock === true, approvalStatus: page.publicationTarget === 'production' ? 'published' : 'approved-preview' }
}

export async function getSiteShell(reader: ContentReader, locale: PublicLocale): Promise<PublicSiteShell> {
  const [settings, navigation] = await Promise.all([reader.getGlobal({ slug: 'site-settings', locale }), reader.getGlobal({ slug: 'navigation', locale })])
  return { locale, demoBanner: stringValue(settings?.demoBanner), nav: navItems(navigation?.primaryItems), footer: navItems(navigation?.footerItems), seo: { titleSuffix: stringValue((settings?.seoDefaults as Record<string, unknown> | undefined)?.titleSuffix), description: stringValue((settings?.seoDefaults as Record<string, unknown> | undefined)?.description) } }
}
