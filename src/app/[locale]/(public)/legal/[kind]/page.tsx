import { LegalPage } from '@/components/public/support-pages'
import { getPublicReaders } from '@/server/public-readers'
import { getLegalDocument } from '@/server/public-support'
import { isLegalKind, isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const routeKeys = { privacy: 'legal-privacy', terms: 'legal-terms', grievance: 'legal-grievance', accessibility: 'legal-accessibility', 'regulatory-disclosures': 'legal-regulatory-disclosures' } as const
// Nothing is prerendered at build time (no database needed); an empty list is what lets Next cache each page on first request and regenerate it every 300 s (layout `revalidate`, D-075).
export function generateStaticParams() { return [] }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; kind: string }> }): Promise<Metadata> { const { locale, kind } = await params; return isPublicLocale(locale) && kind in routeKeys ? publicPageMetadata(locale, routeKeys[kind as keyof typeof routeKeys]) : {} }
export default async function LegalRoute({ params }: { params: Promise<{ locale: string; kind: string }> }) {
  const { locale, kind } = await params
  if (!isPublicLocale(locale) || !isLegalKind(kind)) notFound()
  const document = await getLegalDocument((await getPublicReaders(locale)).support, locale, kind)
  return <LegalPage locale={locale} kind={kind} document={document} />
}
