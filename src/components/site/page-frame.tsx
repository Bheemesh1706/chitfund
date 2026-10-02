import type { ReactNode } from 'react'
import type { PageRouteKey } from '@/server/route-registry'
import { PreviewStateHarness } from './preview-state-harness'

export function PageFrame({ children, pageKey, state = 'default' }: { children: ReactNode; pageKey: PageRouteKey | 'not-found'; state?: string }) {
  return <main id="main-content" className="page-frame shell" data-qa={`screen-${pageKey}-frame`} data-state={state}><PreviewStateHarness pageKey={pageKey}>{children}</PreviewStateHarness></main>
}
