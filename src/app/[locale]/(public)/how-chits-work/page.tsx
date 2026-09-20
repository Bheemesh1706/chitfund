import { EducationPage } from '@/components/public/education-page'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getPublishedPage } from '@/server/public-content'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'how-chits-work') : {} }

export default async function HowChitsWorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  const page = await getPublishedPage(createPreviewPublicReaders(locale).content, locale, 'how-chits-work')
  return <EducationPage locale={locale} routeKey="how-chits-work" page={page?.availability === 'available' ? page : null} />
}
