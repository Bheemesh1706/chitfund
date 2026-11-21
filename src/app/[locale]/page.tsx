import { AuctionPreview, EducationIntro, PlanPreview, SampleLabel } from '@/components/public/content-sections'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { formatIndiaTime } from '@/server/auction-freshness'
import { listPublicAuctions } from '@/server/public-auctions'
import { getPublishedPage } from '@/server/public-content'
import { getPublishedPlans } from '@/server/public-plans'
import { getPublicReaders } from '@/server/public-readers'
import { env } from '@/server/env'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { throwPreviewErrorUntilRetry } from '@/lib/preview-error-once'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const previewClock = { now: () => new Date(process.env.SEED_REFERENCE_TIME ?? '2026-09-19T04:30:00.000Z') }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return isPublicLocale(locale) ? publicPageMetadata(locale, 'home') : {}
}

export default async function LocaleHomePage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ __previewThrow?: string }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  await throwPreviewErrorUntilRetry(query.__previewThrow)
  const readers = await getPublicReaders(locale)
  const [page, plans, auctions] = await Promise.all([
    getPublishedPage(readers.content, locale, 'home'),
    getPublishedPlans(readers.plans, locale),
    listPublicAuctions(readers.auctions, previewClock, { locale, scope: 'current' }),
  ])
  if (!page || page.availability === 'approvalPending') return <PageFrame pageKey="home" state="empty"><RouteState kind={page?.availability === 'approvalPending' ? 'approval-pending' : 'empty'} locale={locale} routeKey="home" /></PageFrame>
  return <PageFrame pageKey="home"><section className="hero"><SampleLabel locale={locale} /><h1>{page.title}</h1><p className="page-lead">{page.description}</p><EducationIntro locale={locale} /></section><PlanPreview locale={locale} plans={plans.slice(0, 3)} /><AuctionPreview locale={locale} auctions={auctions.records.slice(0, 2)} />{env.appEnv === 'production' ? null : <p className="generated-at">{locale === 'ta' ? 'மாதிரி நேரம்: ' : 'Sample reference time: '}{formatIndiaTime(previewClock.now())}</p>}</PageFrame>
}
