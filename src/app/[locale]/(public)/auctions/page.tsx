import Link from 'next/link'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { routeHref } from '@/components/site/site-routes'
import { publicPageMetadata } from '@/lib/public-metadata'
import { isPublicLocale, type PublicLocale } from '@/server/route-registry'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return isPublicLocale(locale) ? publicPageMetadata(locale, 'auctions') : {}
}

export default async function AuctionsOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isPublicLocale(locale)) notFound()
  return <AuctionOverview locale={locale} />
}

function AuctionOverview({ locale }: { locale: PublicLocale }) {
  if (locale === 'ta') return <PageFrame pageKey="auctions" state="approval-pending"><RouteState kind="approval-pending" locale={locale} routeKey="auctions" /></PageFrame>
  return <PageFrame pageKey="auctions"><p className="sample-label">Sample content — preview only</p><h1>Auction notices</h1><p className="page-lead">View current and upcoming sample notices separately. No detail is a public commitment.</p><div className="card-grid"><Link className="info-card" href={routeHref(locale, 'auctions-current')}><h2>Current notices</h2><p>View current status and corrections.</p></Link><Link className="info-card" href={routeHref(locale, 'auctions-upcoming')}><h2>Upcoming notices</h2><p>View sample schedules.</p></Link></div></PageFrame>
}
