import type { ReactNode } from 'react'
import type { PageRouteKey } from '@/server/route-registry'

export function PageFrame({ children, pageKey, state = 'default' }: { children: ReactNode; pageKey: PageRouteKey | 'not-found'; state?: string }) {
  return <main id="main-content" className="page-frame shell" data-qa={`screen-${pageKey}-frame`} data-state={state}>{children}</main>
}
