'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { counterpartLocale, routeHref } from './site-routes'

const SAFE_LOCALE_QUERY_KEYS = ['group', 'from', 'to', 'page', 'plan'] as const

/** Preserve only route-safe public filters when switching locale. */
export function safeLocaleSearch(search: URLSearchParams): string | undefined {
  const safe = new URLSearchParams()
  for (const key of SAFE_LOCALE_QUERY_KEYS) {
    const value = search.get(key)
    if (value) safe.set(key, value)
  }
  const output = safe.toString()
  return output || undefined
}

export function LanguageSwitch({ locale, routeKey }: { locale: PublicLocale; routeKey: PageRouteKey }) {
  const target = counterpartLocale(locale)
  const search = safeLocaleSearch(useSearchParams())
  return <Link className="language-switch" data-qa="shell-language-switch" href={routeHref(target, routeKey, search)} lang={target}>{target === 'ta' ? 'தமிழ்' : 'English'}</Link>
}
