import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { isPublicLocale } from '@/server/route-registry'
import { notFound } from 'next/navigation'

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  return <PageFrame pageKey="home"><h1>{locale === 'ta' ? 'சீட்டுகளைப் புரிந்துகொண்டு முடிவெடுங்கள்' : 'Understand chits, then decide'}</h1><RouteState kind="empty" locale={locale} routeKey="home" /></PageFrame>
}
