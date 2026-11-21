import Link from 'next/link'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { SampleLabel } from '@/components/public/content-sections'
import { AuctionRecovery } from '@/components/site/preview-state-harness'
import { routeHref } from '@/components/site/site-routes'
import { publicPageMetadata } from '@/lib/public-metadata'
import { isPublicLocale, type PublicLocale } from '@/server/route-registry'
import { getPublicReaders } from '@/server/public-readers'
import { listPublicAuctions, type AuctionResult } from '@/server/public-auctions'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { publicClock } from '@/server/public-clock'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return isPublicLocale(locale) ? publicPageMetadata(locale, 'auctions') : {}
}

export default async function AuctionsOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  const reader = (await getPublicReaders(locale)).auctions
  const result = await listPublicAuctions(reader, publicClock, { locale, scope: 'overview' })
  return <AuctionOverview locale={locale} result={result} />
}

function AuctionOverview({ locale, result }: { locale: PublicLocale; result: AuctionResult }) {
  if (locale === 'ta') return <PageFrame pageKey="auctions" state="approval-pending"><RouteState kind="approval-pending" locale={locale} routeKey="auctions" titleLevel={1} /></PageFrame>
  if (result.availability === 'unavailable') return <PageFrame pageKey="auctions" state="unavailable"><RouteState kind="unavailable" locale={locale} routeKey="auctions" titleLevel={1}><AuctionRecovery locale={locale} /></RouteState></PageFrame>
  return <PageFrame pageKey="auctions"><SampleLabel locale={locale} /><h1>Auction notices</h1><p className="page-lead">View current and upcoming auction notices separately. No detail is a commitment, so please confirm with the branch.</p><p className="empty-note" data-qa="auction-overview-count">{result.total ? `${result.total} auction notices are currently available.` : 'No auction notices are available right now.'}</p><div className="card-grid"><Link className="info-card" href={routeHref(locale, 'auctions-current')}><h2>Current notices</h2><p>View current status and corrections.</p></Link><Link className="info-card" href={routeHref(locale, 'auctions-upcoming')}><h2>Upcoming notices</h2><p>View upcoming schedules.</p></Link></div></PageFrame>
}
