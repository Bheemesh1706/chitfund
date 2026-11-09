import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { routeHref } from '@/components/site/site-routes'
import type { PublicAuction } from '@/server/public-auctions'
import type { PublicPlan } from '@/server/public-plans'
import type { PublicLocale } from '@/server/route-registry'

const copy = {
  en: { sample: 'Sample content — preview only', plans: 'Owner-supplied plan examples', auctions: 'Auction preview', how: 'How chits work', viewPlans: 'Review draft plans', viewAuctions: 'View auction notices', noPlans: 'No owner-supplied draft plans are available yet.', noAuctions: 'No sample auction notices are available yet.' },
  ta: { sample: 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்', plans: 'உரிமையாளர் வழங்கிய திட்ட உதாரணங்கள்', auctions: 'ஏல முன்னோட்டம்', how: 'சீட்டுகள் எவ்வாறு செயல்படுகின்றன', viewPlans: 'வரைவு திட்டங்களை மதிப்பாய்வு செய்யவும்', viewAuctions: 'ஏல அறிவிப்புகளைப் பார்க்கவும்', noPlans: 'உரிமையாளர் வழங்கிய வரைவு திட்டங்கள் இன்னும் இல்லை.', noAuctions: 'மாதிரி ஏல அறிவிப்புகள் இன்னும் இல்லை.' },
} as const

export function SampleLabel({ locale }: { locale: PublicLocale }) { return <p className="sample-label">{copy[locale].sample}</p> }

export function PlanPreview({ locale, plans }: { locale: PublicLocale; plans: readonly PublicPlan[] }) {
  if (!plans.length) return <p className="empty-note" data-qa="home-plans-empty">{copy[locale].noPlans}</p>
  return <section className="content-section" aria-labelledby="home-plans"><div className="section-heading"><h2 id="home-plans">{copy[locale].plans}</h2><SampleLabel locale={locale} /></div><div className="card-grid">{plans.map((plan) => <article className="info-card" key={plan.stableKey}><h3>{plan.name}</h3><p>{plan.goal}</p><p>{plan.disclosureSummary}</p><span className="status-pill">{plan.status}</span></article>)}</div><Button asChild variant="outline"><Link href={routeHref(locale, 'plans')}>{copy[locale].viewPlans}</Link></Button></section>
}

export function AuctionPreview({ locale, auctions }: { locale: PublicLocale; auctions: readonly PublicAuction[] }) {
  if (!auctions.length) return <p className="empty-note" data-qa="home-auctions-empty">{copy[locale].noAuctions}</p>
  return <section className="content-section" aria-labelledby="home-auctions"><div className="section-heading"><h2 id="home-auctions">{copy[locale].auctions}</h2><SampleLabel locale={locale} /></div><div className="card-grid">{auctions.map((auction) => <article className="info-card" key={auction.id}><h3>{auction.groupReference}</h3><p>{auction.status.replace('_', ' ')}</p><p>{auction.freshness === 'fresh' ? auction.scheduledAt : `${auction.freshness}: confirm with branch`}</p></article>)}</div><Button asChild variant="outline"><Link href={routeHref(locale, 'auctions-current')}>{copy[locale].viewAuctions}</Link></Button></section>
}

export function EducationIntro({ locale }: { locale: PublicLocale }) { return <section className="education-intro"><p>{locale === 'ta' ? 'முதலில் செயல்முறையைப் புரிந்துகொள்ளுங்கள்; பின்னர் கிளையுடன் விவரங்களை உறுதிப்படுத்துங்கள்.' : 'Understand the process first, then confirm any details with the branch.'}</p><Button asChild><Link href={routeHref(locale, 'how-chits-work')}>{copy[locale].how}</Link></Button></section> }
