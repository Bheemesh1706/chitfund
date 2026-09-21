import { isPublicLocale, type PageRouteKey, type PublicLocale } from '@/server/route-registry'

export type RecoveryRoute = PageRouteKey | 'not-found'
export function recoveryRoute(pathname: string | null): { locale: PublicLocale; routeKey: RecoveryRoute } {
  const segments = (pathname ?? '').split('/').filter(Boolean)
  const locale: PublicLocale = isPublicLocale(segments[0] ?? '') ? segments[0] as PublicLocale : 'en'
  const path = segments.slice(isPublicLocale(segments[0] ?? '') ? 1 : 0).join('/')
  const routes: Record<string, RecoveryRoute> = { '': 'home', about: 'about', 'how-chits-work': 'how-chits-work', plans: 'plans', 'why-us': 'why-us', auctions: 'auctions', 'auctions/current': 'auctions-current', 'auctions/upcoming': 'auctions-upcoming', branch: 'branch', faqs: 'faqs', contact: 'contact', 'legal/privacy': 'legal-privacy', 'legal/terms': 'legal-terms', 'legal/grievance': 'legal-grievance', 'legal/accessibility': 'legal-accessibility', 'legal/regulatory-disclosures': 'legal-regulatory-disclosures' }
  return { locale, routeKey: routes[path] ?? 'not-found' }
}
