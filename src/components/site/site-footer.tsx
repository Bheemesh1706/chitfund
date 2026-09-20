import Link from 'next/link'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { routeHref } from './site-routes'

export function SiteFooter({ items, locale }: { items: { label: string; routeKey: PageRouteKey }[]; locale: PublicLocale }) {
  return <footer className="site-footer" data-qa="shell-footer"><div className="shell"><p>{locale === 'ta' ? 'மாதிரி உள்ளடக்கம் — தகவலை வெளியிடுவதற்கு முன் சரிபார்க்கவும்.' : 'Sample content — verify information before publication.'}</p><nav aria-label={locale === 'ta' ? 'அடிக்குறிப்பு வழிசெலுத்தல்' : 'Footer navigation'}>{items.map((item) => <Link key={item.routeKey} href={routeHref(locale, item.routeKey)}>{item.label}</Link>)}</nav></div></footer>
}
