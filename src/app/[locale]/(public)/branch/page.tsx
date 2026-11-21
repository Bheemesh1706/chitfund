import { BranchPage } from '@/components/public/support-pages'
import { getPublicReaders } from '@/server/public-readers'
import { getPublicBranches } from '@/server/public-support'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

// Nothing is prerendered at build time (no database needed); an empty list is what lets Next cache each page on first request and regenerate it every 300 s (layout `revalidate`, D-075).
export function generateStaticParams() { return [] }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'branch') : {} }

export default async function BranchRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  const branches = await getPublicBranches((await getPublicReaders(locale)).support, locale)
  return <BranchPage locale={locale} branches={branches} />
}
