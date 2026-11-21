import { EducationPage } from '@/components/public/education-page'
import { getPublicReaders } from '@/server/public-readers'
import { getPublishedPage } from '@/server/public-content'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

// Nothing is prerendered at build time (no database needed); an empty list is what lets Next cache each page on first request and regenerate it every 300 s (layout `revalidate`, D-075).
export function generateStaticParams() { return [] }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'why-us') : {} }

export default async function WhyUsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  const page = await getPublishedPage((await getPublicReaders(locale)).content, locale, 'why-us')
  return <EducationPage locale={locale} routeKey="why-us" page={page?.availability === 'available' ? page : null} />
}
