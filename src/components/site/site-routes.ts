import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

export const routePaths: Record<PageRouteKey, string> = {
  home: '', about: '/about', 'how-chits-work': '/how-chits-work', plans: '/plans', 'why-us': '/why-us', auctions: '/auctions', 'auctions-current': '/auctions/current', 'auctions-upcoming': '/auctions/upcoming', branch: '/branch', faqs: '/faqs', contact: '/contact', 'legal-privacy': '/legal/privacy', 'legal-terms': '/legal/terms', 'legal-grievance': '/legal/grievance', 'legal-accessibility': '/legal/accessibility', 'legal-regulatory-disclosures': '/legal/regulatory-disclosures',
}

export function routeHref(locale: PublicLocale, routeKey: PageRouteKey, search?: string) {
  return `/${locale}${routePaths[routeKey]}${search ? `?${search}` : ''}`
}

export function counterpartLocale(locale: PublicLocale): PublicLocale { return locale === 'en' ? 'ta' : 'en' }
