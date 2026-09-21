import type { PageRouteKey, PublicLocale } from './route-registry'
import { isPubliclyVisibleDocument } from './public-visibility'
import { env, type AppEnvironment } from './env'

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

export async function getPublishedPage(reader: ContentReader, locale: PublicLocale, slug: PageRouteKey, appEnv: AppEnvironment = env.appEnv): Promise<PublicPage | ApprovalPending | null> {
  const page = await reader.findPage({ locale, slug })
  if (!page || !isPubliclyVisibleDocument(page, appEnv)) return null
  const title = stringValue(page.title)
  const regulated = page.contentClassification === 'regulatory'
  if (locale === 'ta' && regulated && !title) return { availability: 'approvalPending', routeKey: slug, locale }
  if (!title) return null
  return { availability: 'available', slug, title, description: stringValue(page.description), blocks: page.blocks ?? [], isMock: page.isMock === true, approvalStatus: page.publicationTarget === 'production' ? 'published' : 'approved-preview' }
}

export async function getSiteShell(reader: ContentReader, locale: PublicLocale, appEnv: AppEnvironment = env.appEnv): Promise<PublicSiteShell> {
  const [settings, navigation] = await Promise.all([reader.getGlobal({ slug: 'site-settings', locale }), reader.getGlobal({ slug: 'navigation', locale })])
  const visibleSettings = settings && isPubliclyVisibleDocument(settings, appEnv) ? settings : undefined
  const visibleNavigation = navigation && isPubliclyVisibleDocument(navigation, appEnv) ? navigation : undefined
  return { locale, demoBanner: stringValue(visibleSettings?.demoBanner), nav: navItems(visibleNavigation?.primaryItems), footer: navItems(visibleNavigation?.footerItems), seo: { titleSuffix: stringValue((visibleSettings?.seoDefaults as Record<string, unknown> | undefined)?.titleSuffix), description: stringValue((visibleSettings?.seoDefaults as Record<string, unknown> | undefined)?.description) } }
}
