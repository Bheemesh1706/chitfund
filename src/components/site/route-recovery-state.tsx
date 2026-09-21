'use client'

import { usePathname } from 'next/navigation'
import { PageFrame } from './page-frame'
import { RouteState, type RouteStateKind } from './route-state'
import { recoveryRoute } from './route-recovery'

export function RouteRecoveryState({ kind }: { kind: RouteStateKind }) {
  const { locale, routeKey } = recoveryRoute(usePathname())
  return <PageFrame pageKey={routeKey} state={kind}><RouteState kind={kind} locale={locale} routeKey={routeKey} /></PageFrame>
}
