import { BranchPage } from '@/components/public/support-pages'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { getPublicBranches } from '@/server/public-support'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'branch') : {} }

export default async function BranchRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  const branches = await getPublicBranches(createPreviewPublicReaders(locale).support, locale)
  return <BranchPage locale={locale} branches={branches} />
}
