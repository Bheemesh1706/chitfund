import { EducationPage } from '@/components/public/education-page'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getPublishedPage } from '@/server/public-content'
import { isPublicLocale } from '@/server/route-registry'
import { notFound } from 'next/navigation'

export default async function WhyUsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  const page = await getPublishedPage(createPreviewPublicReaders(locale).content, locale, 'why-us')
  return <EducationPage locale={locale} routeKey="why-us" page={page?.availability === 'available' ? page : null} />
}
