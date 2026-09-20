import type { Metadata } from 'next'
import '@/app/globals.css'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { RouteAwarePublicShell } from '@/components/site/route-aware-public-shell'
import { getSiteShell, type ContentReader, type PublicSiteShell } from '@/server/public-content'
import { isPublicLocale, type PublicLocale } from '@/server/route-registry'

export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isPublicLocale(locale)) return {}
  const shell = await readShell(locale)
  const base = locale === 'ta' ? 'ஸ்ரீ கருமாரி அம்மன் சீட்டு நிதி' : 'Sri Karumari Amman Chit Funds'
  return { title: shell?.seo.titleSuffix ? `${base} | ${shell.seo.titleSuffix}` : base, description: shell?.seo.description || 'Public information website preview.', robots: { index: false, follow: false } }
}
async function readShell(locale: PublicLocale): Promise<PublicSiteShell | undefined> {
  try {
    const { getPayloadClient } = await import('@/lib/payload')
    const payload = await getPayloadClient()
    const reader: ContentReader = { findPage: async () => null, getGlobal: async ({ slug, locale: requestedLocale }) => payload.findGlobal({ slug, locale: requestedLocale, depth: 0 }) as unknown as Promise<Record<string, unknown>> }
    return await getSiteShell(reader, locale)
  } catch { return undefined }
}
export default async function LocaleLayout({ children, params }: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: rawLocale } = await params
  if (!isPublicLocale(rawLocale)) notFound()
  const locale = rawLocale
  const shell = await readShell(locale)
  return <html lang={locale}><body><RouteAwarePublicShell locale={locale} shell={shell}>{children}</RouteAwarePublicShell></body></html>
}
