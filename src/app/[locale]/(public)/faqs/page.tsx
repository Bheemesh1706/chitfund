import { FaqPage } from '@/components/public/support-pages'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getPublishedFaqs } from '@/server/public-support'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'faqs') : {} }

export default async function FaqsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string | string[] }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  const q = typeof query.q === 'string' ? query.q : undefined
  const faqs = await getPublishedFaqs(createPreviewPublicReaders(locale).support, locale, q)
  return <FaqPage locale={locale} faqs={faqs} />
}
