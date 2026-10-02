import type { ReactNode } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import type { PageRouteKey, PublicLocale } from '@/server/route-registry'

export type RouteStateKind = 'loading' | 'empty' | 'unavailable' | 'approval-pending' | 'error'
const copy: Record<Exclude<RouteStateKind, 'approval-pending'>, Record<PublicLocale, { title: string; body: string }>> = {
  loading: { en: { title: 'Loading sample information', body: 'Please wait while this page is prepared.' }, ta: { title: 'மாதிரி தகவல் ஏற்றப்படுகிறது', body: 'இந்தப் பக்கம் தயாராகும் வரை காத்திருக்கவும்.' } },
  empty: { en: { title: 'No sample information yet', body: 'This section has no approved preview records.' }, ta: { title: 'மாதிரி தகவல் இன்னும் இல்லை', body: 'இந்தப் பிரிவில் அங்கீகரிக்கப்பட்ட முன்னோட்டப் பதிவுகள் இல்லை.' } },
  unavailable: { en: { title: 'Information is temporarily unavailable', body: 'Please try again later or visit another public information page.' }, ta: { title: 'தகவல் தற்காலிகமாக கிடைக்கவில்லை', body: 'பின்னர் முயற்சிக்கவும் அல்லது வேறு பொதுத் தகவல் பக்கத்தைப் பார்வையிடவும்.' } },
  error: { en: { title: 'We could not show this information', body: 'Please try again later.' }, ta: { title: 'இந்தத் தகவலைக் காட்ட முடியவில்லை', body: 'பின்னர் முயற்சிக்கவும்.' } },
}
export function RouteState({ kind, locale, routeKey, children }: { kind: RouteStateKind; locale: PublicLocale; routeKey: PageRouteKey | 'not-found'; children?: ReactNode }) {
  if (kind === 'loading') return <div data-qa={`screen-${routeKey}-state`} aria-live="polite"><Skeleton className="route-state-skeleton" /><span className="sr-only">{copy.loading[locale].title}</span></div>
  const text = kind === 'approval-pending' ? (locale === 'ta' ? { title: 'தமிழ் உள்ளடக்க அங்கீகாரம் நிலுவையில் உள்ளது', body: 'அங்கீகரிக்கப்பட்ட தமிழ் தகவல் கிடைக்கும் வரை ஆங்கில உள்ளடக்கம் காட்டப்படாது.' } : { title: 'Content approval is pending', body: 'Approved information is not yet available.' }) : copy[kind][locale]
  return <Alert data-qa={`screen-${routeKey}-state`} className="route-state"><AlertTitle>{text.title}</AlertTitle><AlertDescription>{text.body}</AlertDescription>{children}</Alert>
}
