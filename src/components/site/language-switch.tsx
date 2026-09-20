import Link from 'next/link'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { counterpartLocale, routeHref } from './site-routes'

export function LanguageSwitch({ locale, routeKey, search }: { locale: PublicLocale; routeKey: PageRouteKey; search?: string }) {
  const target = counterpartLocale(locale)
  return <Link className="language-switch" data-qa="shell-language-switch" href={routeHref(target, routeKey, search)} lang={target}>{target === 'ta' ? 'தமிழ்' : 'English'}</Link>
}
