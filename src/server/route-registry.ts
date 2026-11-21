export const PAGE_ROUTE_KEYS = [
  'home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming',
  'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures',
] as const

export type PageRouteKey = (typeof PAGE_ROUTE_KEYS)[number]
export const LOCALES = ['en', 'ta'] as const
export type PublicLocale = (typeof LOCALES)[number]

export function isPageRouteKey(value: string): value is PageRouteKey { return (PAGE_ROUTE_KEYS as readonly string[]).includes(value) }
export function isPublicLocale(value: string): value is PublicLocale { return (LOCALES as readonly string[]).includes(value) }

/** The five legal documents served at `/{locale}/legal/{kind}`; any other kind is a 404. */
export const LEGAL_KINDS = ['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'] as const
export function isLegalKind(value: string): boolean { return (LEGAL_KINDS as readonly string[]).includes(value) }
