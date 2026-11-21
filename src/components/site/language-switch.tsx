'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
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

type SwitchProps = { locale: PublicLocale; routeKey: PageRouteKey }

function SwitchLink({ locale, routeKey, search }: SwitchProps & { search?: string }) {
  const target = counterpartLocale(locale)
  return <Link className="language-switch" data-qa="shell-language-switch" href={routeHref(target, routeKey, search)} lang={target}>{target === 'ta' ? 'தமிழ்' : 'English'}</Link>
}

function SwitchWithQuery(props: SwitchProps) {
  return <SwitchLink {...props} search={safeLocaleSearch(useSearchParams())} />
}

/**
 * Reading the query string needs a Suspense boundary so a page can still be prerendered and cached (D-075): the
 * prerendered HTML carries the plain counterpart link and the browser adds the allowlisted filters after hydration.
 */
export function LanguageSwitch(props: SwitchProps) {
  return <Suspense fallback={<SwitchLink {...props} />}><SwitchWithQuery {...props} /></Suspense>
}
