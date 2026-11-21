'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import type { PublicSiteShell } from '@/server/public-content'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'
import { routePaths } from './site-routes'
import { PublicShell } from './public-shell'

function routeKeyForPathname(locale: PublicLocale, pathname: string): PageRouteKey {
  const path = pathname.startsWith(`/${locale}`) ? pathname.slice(locale.length + 1) || '/' : pathname
  const match = (Object.entries(routePaths) as [PageRouteKey, string][])
    .sort((a, b) => b[1].length - a[1].length)
    .find(([, routePath]) => (routePath || '/') === path)
  return match?.[0] ?? 'home'
}

export function RouteAwarePublicShell({ children, locale, shell, previewMode }: { children: ReactNode; locale: PublicLocale; shell?: PublicSiteShell; previewMode: boolean }) {
  const routeKey = routeKeyForPathname(locale, usePathname())
  return <PublicShell locale={locale} routeKey={routeKey} shell={shell} previewMode={previewMode}>{children}</PublicShell>
}

export { routeKeyForPathname }
