import { Suspense, type ReactNode } from 'react'
import type { PageRouteKey } from '@/server/route-registry'
import { PreviewStateHarness } from './preview-state-harness'

// `prerendered` is for the statically generated global 404: the harness reads
// search params, which must sit in a Suspense boundary there. The fallback is the
// real content, so the prerendered HTML is the visible page, not an empty shell.
export function PageFrame({ children, pageKey, state = 'default', prerendered = false }: { children: ReactNode; pageKey: PageRouteKey | 'not-found'; state?: string; prerendered?: boolean }) {
  const harness = <PreviewStateHarness pageKey={pageKey}>{children}</PreviewStateHarness>
  return <main id="main-content" className="page-frame shell" data-qa={`screen-${pageKey}-frame`} data-state={state}>{prerendered ? <Suspense fallback={children}>{harness}</Suspense> : harness}</main>
}
