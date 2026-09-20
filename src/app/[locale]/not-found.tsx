import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { isPublicLocale, type PublicLocale } from '@/server/route-registry'

export default async function NotFound({ params }: { params: Promise<{ locale?: string }> }) {
  const { locale: rawLocale } = await params
  const locale: PublicLocale = isPublicLocale(rawLocale ?? '') ? rawLocale as PublicLocale : 'en'
  return <PageFrame pageKey="not-found"><h1>Page not found</h1><RouteState kind="unavailable" locale={locale} routeKey="home" /></PageFrame>
}
