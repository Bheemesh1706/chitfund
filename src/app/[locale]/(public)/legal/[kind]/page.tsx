import { LegalPage } from '@/components/public/support-pages'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getLegalDocument } from '@/server/public-support'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const kinds = new Set(['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'])
const routeKeys = { privacy: 'legal-privacy', terms: 'legal-terms', grievance: 'legal-grievance', accessibility: 'legal-accessibility', 'regulatory-disclosures': 'legal-regulatory-disclosures' } as const
export async function generateMetadata({ params }: { params: Promise<{ locale: string; kind: string }> }): Promise<Metadata> { const { locale, kind } = await params; return isPublicLocale(locale) && kind in routeKeys ? publicPageMetadata(locale, routeKeys[kind as keyof typeof routeKeys]) : {} }
export default async function LegalRoute({ params }: { params: Promise<{ locale: string; kind: string }> }) {
  const { locale, kind } = await params
  if (!isPublicLocale(locale) || !kinds.has(kind)) notFound()
  const document = await getLegalDocument(createPreviewPublicReaders(locale).support, locale, kind)
  return <LegalPage locale={locale} kind={kind} document={document} />
}
