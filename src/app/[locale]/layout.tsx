import type { Metadata } from 'next'
import '@/app/globals.css'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { RouteAwarePublicShell } from '@/components/site/route-aware-public-shell'
import { getPublicSiteShell } from '@/server/public-readers'
import type { PublicSiteShell } from '@/server/public-content'
import { isPublicLocale, type PublicLocale } from '@/server/route-registry'
import { env } from '@/server/env'

// Public pages are cached and regenerated at most every 300 s (D-075). A page that reads request data (query string,
// headers) or must follow the real clock (home, auctions) is still rendered per request. A CMS publish also refreshes
// the affected paths at once through revalidatePublicAfterChange.
export const revalidate = 300
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isPublicLocale(locale)) return { metadataBase: new URL(env.siteUrl) }
  const shell = await readShell(locale)
  const base = locale === 'ta' ? 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ்' : 'Sri Devi Karumari Amman Chit Funds'
  return { metadataBase: new URL(env.siteUrl), title: shell?.seo.titleSuffix ? `${base} | ${shell.seo.titleSuffix}` : base, description: shell?.seo.description || 'Chit fund information from Sri Devi Karumari Amman Chit Funds, Thiruverkadu, Chennai.', ...(env.siteIndexingEnabled ? {} : { robots: { index: false, follow: false } }) }
}
async function readShell(locale: PublicLocale): Promise<PublicSiteShell | undefined> {
  try {
    return await getPublicSiteShell(locale)
  } catch { return undefined }
}
export default async function LocaleLayout({ children, params }: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: rawLocale } = await params
  if (!isPublicLocale(rawLocale)) notFound()
  const locale = rawLocale
  const shell = await readShell(locale)
  return <html lang={locale}><body><RouteAwarePublicShell locale={locale} shell={shell} previewMode={env.appEnv !== 'production'}>{children}</RouteAwarePublicShell></body></html>
}
