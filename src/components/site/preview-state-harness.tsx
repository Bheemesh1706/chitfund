'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { routeHref } from './site-routes'
import { RouteState, type RouteStateKind } from './route-state'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

type PreviewState = Exclude<RouteStateKind, 'approval-pending'> | 'success'

function requestedState(value: string | null): PreviewState | null {
  return value === 'empty' || value === 'loading' || value === 'error' || value === 'unavailable' || value === 'success' ? value : null
}

/**
 * A dev-only visual state seam used by Playwright. It never changes a reader,
 * fixture, or production response: production builds statically return the
 * real page children, irrespective of query parameters.
 */
/**
 * Production returns the children untouched and never reads the query string, so cached pages stay prerenderable (D-075).
 * `NODE_ENV` is inlined at build time, so the development seam below is removed from production bundles.
 */
export function PreviewStateHarness(props: { children: ReactNode; pageKey: PageRouteKey | 'not-found' }) {
  return process.env.NODE_ENV === 'production' ? <>{props.children}</> : <PreviewStateSeam {...props} />
}

function PreviewStateSeam({ children, pageKey }: { children: ReactNode; pageKey: PageRouteKey | 'not-found' }) {
  const params = useSearchParams()
  const pathname = usePathname()
  const locale: PublicLocale = pathname?.split('/')[1] === 'ta' ? 'ta' : 'en'
  const state = process.env.NODE_ENV === 'production' ? null : requestedState(params.get('__previewState'))
  const auction = pageKey === 'auctions' || pageKey === 'auctions-current' || pageKey === 'auctions-upcoming'
  const stale = process.env.NODE_ENV !== 'production' && auction && params.get('__previewAuctionScenario') === 'stale'
  if ((!state || state === 'success') && !stale) return <>{children}</>
  if ((!state || state === 'success') && stale) return <>{children}<p className="empty-note" data-qa="auction-stale-preview">{locale === 'ta' ? 'இந்தப் புதுப்பிப்பு பழையதாக இருக்கலாம். திட்டமிடுவதற்கு முன் கிளையுடன் உறுதிப்படுத்தவும்.' : 'This update may be out of date. Confirm with the branch before making plans.'}</p></>

  const cleanHref = pathname || routeHref(locale, pageKey === 'not-found' ? 'home' : pageKey)
  const routeState = state as Exclude<PreviewState, 'success'>
  const title = state === 'empty' && pageKey === 'home'
    ? (locale === 'ta' ? 'வெளியிடப்பட்ட முன்னோட்ட சிறப்பம்சங்கள் இல்லை' : 'No published preview highlights')
    : undefined

  return <section data-qa={`screen-${pageKey}-preview-state`} data-preview-state={state} aria-label="Preview state harness">
    {title ? <h1>{title}</h1> : null}
    <RouteState kind={routeState} locale={locale} routeKey={pageKey}>
      {state === 'empty' && pageKey === 'home' ? <p>{locale === 'ta' ? 'சீட்டு முறையைப் புரிந்துகொள்ளுங்கள் அல்லது கிளைக்கு முன்னோட்ட விசாரணையை அனுப்புங்கள்.' : 'Learn how chits work or send a preview enquiry to the branch.'}</p> : null}
      {state === 'unavailable' && auction ? <AuctionRecovery locale={locale} /> : null}
      {state === 'error' ? <Button type="button" variant="outline" onClick={() => window.location.assign(cleanHref)}>{locale === 'ta' ? 'மீண்டும் முயல்க' : 'Retry'}</Button> : null}
    </RouteState>
  </section>
}

export function AuctionRecovery({ locale }: { locale: PublicLocale }) {
  return <div className="support-actions" data-qa="auction-unavailable-recovery">
    <p className="support-reason">{locale === 'ta' ? 'ஏல விவரங்களை இப்போது உறுதிப்படுத்த முடியவில்லை. கிளைத் தகவலைப் பார்க்கவும் அல்லது எங்களுக்கு விசாரணை அனுப்பவும்.' : 'We cannot confirm auction details right now. Please check the branch information or send us an enquiry.'}</p>
    <Link className="reset-link" href={routeHref(locale, 'branch')}>{locale === 'ta' ? 'கிளை தகவல்' : 'Branch information'}</Link>
    <Link className="reset-link" href={routeHref(locale, 'contact')}>{locale === 'ta' ? 'விசாரணை அனுப்பவும்' : 'Send an enquiry'}</Link>
  </div>
}
