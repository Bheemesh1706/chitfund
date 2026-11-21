import type { ReactNode } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

export type RouteStateKind = 'loading' | 'empty' | 'unavailable' | 'approval-pending' | 'error'
const copy: Record<Exclude<RouteStateKind, 'approval-pending'>, Record<PublicLocale, { title: string; body: string }>> = {
  loading: { en: { title: 'Loading information', body: 'Please wait while this page is prepared.' }, ta: { title: 'தகவல் ஏற்றப்படுகிறது', body: 'இந்தப் பக்கம் தயாராகும் வரை காத்திருக்கவும்.' } },
  empty: { en: { title: 'No information to show yet', body: 'There is nothing in this section right now. Please check again later or contact the branch.' }, ta: { title: 'காட்டுவதற்குத் தகவல் இன்னும் இல்லை', body: 'இந்தப் பிரிவில் தற்போது எதுவும் இல்லை. பின்னர் மீண்டும் பார்க்கவும் அல்லது கிளையைத் தொடர்புகொள்ளவும்.' } },
  unavailable: { en: { title: 'Information is temporarily unavailable', body: 'Please try again later or visit another public information page.' }, ta: { title: 'தகவல் தற்காலிகமாக கிடைக்கவில்லை', body: 'பின்னர் முயற்சிக்கவும் அல்லது வேறு பொதுத் தகவல் பக்கத்தைப் பார்வையிடவும்.' } },
  error: { en: { title: 'We could not show this information', body: 'Please try again later.' }, ta: { title: 'இந்தத் தகவலைக் காட்ட முடியவில்லை', body: 'பின்னர் முயற்சிக்கவும்.' } },
}
/** `titleLevel={1}` when the state replaces the whole page, so the page still has a level-one heading. */
export function RouteState({ kind, locale, routeKey, titleLevel = 2, children }: { kind: RouteStateKind; locale: PublicLocale; routeKey: PageRouteKey | 'not-found'; titleLevel?: 1 | 2; children?: ReactNode }) {
  if (kind === 'loading') return <div data-qa={`screen-${routeKey}-state`} aria-live="polite"><Skeleton className="route-state-skeleton" /><span className="sr-only">{copy.loading[locale].title}</span></div>
  const text = kind === 'approval-pending' ? (locale === 'ta' ? { title: 'இந்தப் பக்கம் இன்னும் தமிழில் கிடைக்கவில்லை', body: 'விவரங்களுக்கு கிளையைத் தொடர்புகொள்ளவும்.' } : { title: 'This page is not available yet', body: 'Please contact the branch for this information.' }) : copy[kind][locale]
  return <Alert data-qa={`screen-${routeKey}-state`} className="route-state"><AlertTitle level={titleLevel}>{text.title}</AlertTitle><AlertDescription>{text.body}</AlertDescription>{children}</Alert>
}
