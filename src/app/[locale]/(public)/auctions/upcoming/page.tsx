import { AuctionPage } from '@/components/public/auction-page'
import { PageFrame } from '@/components/site/page-frame'
import { listPublicAuctions } from '@/server/public-auctions'
import { createPreviewPublicReaders } from '@/server/preview-public-readers'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const clock = { now: () => new Date(process.env.SEED_REFERENCE_TIME ?? '2026-09-19T04:30:00.000Z') }
const value = (input: string | string[] | undefined) => typeof input === 'string' ? input : undefined
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'auctions-upcoming') : {} }
export default async function UpcomingAuctionsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  const reader = createPreviewPublicReaders(locale).auctions
  const args = { locale, scope: 'upcoming' as const, group: value(query.group), from: value(query.from), to: value(query.to), page: value(query.page) }
  const [result, updates, groups] = await Promise.all([listPublicAuctions(reader, clock, args), listPublicAuctions(reader, clock, { locale, scope: 'overview', page: '2' }), reader.findPublicGroupReferences({ locale })])
  return <PageFrame pageKey="auctions-upcoming"><AuctionPage locale={locale} scope="upcoming" result={result} groups={groups} updates={{ ...updates, records: updates.records.filter((record) => record.status === 'postponed' || record.status === 'cancelled') }} /></PageFrame>
}
