import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { routeHref } from '@/components/site/site-routes'
import type { PublicAuction } from '@/server/public-auctions'
import type { PublicPlan } from '@/server/public-plans'
import { env } from '@/server/env'
import { goalLabel } from '@/lib/plan-labels'
import type { PublicLocale } from '@/server/route-registry'

const copy = {
  en: { sample: 'Sample content — preview only', plans: 'Plans and examples', auctions: 'Auction notices', how: 'How chits work', viewPlans: 'Explore example plans', viewAuctions: 'View auction notices', noPlans: 'No plans are available yet.', noAuctions: 'No auction notices are available yet.' },
  ta: { sample: 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்', plans: 'திட்டங்களும் உதாரணங்களும்', auctions: 'ஏல அறிவிப்புகள்', how: 'சீட்டுகள் எவ்வாறு செயல்படுகின்றன', viewPlans: 'மாதிரி திட்டங்களைப் பாருங்கள்', viewAuctions: 'ஏல அறிவிப்புகளைப் பார்க்கவும்', noPlans: 'திட்டங்கள் இன்னும் இல்லை.', noAuctions: 'ஏல அறிவிப்புகள் இன்னும் இல்லை.' },
} as const

/** Preview marker. Never rendered in production (server components only; `env` must not reach the client bundle). */
export function SampleLabel({ locale }: { locale: PublicLocale }) { return env.appEnv === 'production' ? null : <p className="sample-label">{copy[locale].sample}</p> }

export function PlanPreview({ locale, plans }: { locale: PublicLocale; plans: readonly PublicPlan[] }) {
  if (!plans.length) return <p className="empty-note" data-qa="home-plans-empty">{copy[locale].noPlans}</p>
  return <section className="content-section" aria-labelledby="home-plans"><div className="section-heading"><h2 id="home-plans">{copy[locale].plans}</h2><SampleLabel locale={locale} /></div><div className="card-grid">{plans.map((plan) => <article className="info-card" key={plan.stableKey}><h3>{plan.name}</h3><p>{goalLabel(plan.goal, locale)}</p><p>{plan.disclosureSummary}</p></article>)}</div><Button asChild variant="outline"><Link href={routeHref(locale, 'plans')}>{copy[locale].viewPlans}</Link></Button></section>
}

export function AuctionPreview({ locale, auctions }: { locale: PublicLocale; auctions: readonly PublicAuction[] }) {
  if (!auctions.length) return <p className="empty-note" data-qa="home-auctions-empty">{copy[locale].noAuctions}</p>
  return <section className="content-section" aria-labelledby="home-auctions"><div className="section-heading"><h2 id="home-auctions">{copy[locale].auctions}</h2><SampleLabel locale={locale} /></div><div className="card-grid">{auctions.map((auction) => <article className="info-card" key={auction.id}><h3>{auction.groupReference}</h3><p>{auction.status.replace('_', ' ')}</p><p>{auction.freshness === 'fresh' ? auction.scheduledAt : `${auction.freshness}: confirm with branch`}</p></article>)}</div><Button asChild variant="outline"><Link href={routeHref(locale, 'auctions-current')}>{copy[locale].viewAuctions}</Link></Button></section>
}

export function EducationIntro({ locale }: { locale: PublicLocale }) { return <section className="education-intro"><p>{locale === 'ta' ? 'முதலில் செயல்முறையைப் புரிந்துகொள்ளுங்கள்; பின்னர் கிளையுடன் விவரங்களை உறுதிப்படுத்துங்கள்.' : 'Understand the process first, then confirm any details with the branch.'}</p><Button asChild><Link href={routeHref(locale, 'how-chits-work')}>{copy[locale].how}</Link></Button></section> }
