'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { PageFrame } from './page-frame'
import { RouteState, type RouteStateKind } from './route-state'
import { recoveryRoute } from './route-recovery'
import { routeHref } from './site-routes'

const copy = {
  en: { retry: 'Retry', home: 'Go to home' },
  ta: { retry: 'மீண்டும் முயல்க', home: 'முகப்புக்குச் செல்லவும்' },
} as const

export function RouteRecoveryState({ kind, reset }: { kind: RouteStateKind; reset?: () => void }) {
  const { locale, routeKey } = recoveryRoute(usePathname())
  const text = copy[locale]
  return <PageFrame pageKey={routeKey} state={kind}><RouteState kind={kind} locale={locale} routeKey={routeKey} titleLevel={1}>
    {kind === 'error' ? <div className="support-actions" data-qa="route-error-recovery"><Button type="button" variant="outline" onClick={reset}>{text.retry}</Button><Link className="reset-link" href={routeHref(locale, 'home')}>{text.home}</Link></div> : null}
  </RouteState></PageFrame>
}
