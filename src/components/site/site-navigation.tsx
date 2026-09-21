import Link from 'next/link'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { routeHref } from './site-routes'

type Item = { label: string; routeKey: PageRouteKey }
export function SiteNavigation({ items, activeRoute, locale }: { items: Item[]; activeRoute: PageRouteKey; locale: PublicLocale }) {
  return <nav className="site-navigation" data-qa="shell-navigation" aria-label={locale === 'ta' ? 'முதன்மை வழிசெலுத்தல்' : 'Primary navigation'}>{items.map((item) => <Link key={item.routeKey} href={routeHref(locale, item.routeKey)} aria-current={item.routeKey === activeRoute ? 'page' : undefined}>{item.label}</Link>)}</nav>
}
