import { LegalPage } from '@/components/public/support-pages'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getLegalDocument } from '@/server/public-support'
import { isPublicLocale } from '@/server/route-registry'
import { notFound } from 'next/navigation'

const kinds = new Set(['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'])
export default async function LegalRoute({ params }: { params: Promise<{ locale: string; kind: string }> }) {
  const { locale, kind } = await params
  if (!isPublicLocale(locale) || !kinds.has(kind)) notFound()
  const document = await getLegalDocument(createPreviewPublicReaders(locale).support, locale, kind)
  return <LegalPage locale={locale} kind={kind} document={document} />
}
