import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { routeHref } from '@/components/site/site-routes'
import { getPublicReaders } from '@/server/public-readers'
import { getPublishedPage } from '@/server/public-content'
import { OpenGroups } from '@/components/public/open-groups'
import { SampleLabel } from '@/components/public/content-sections'
import { getPublicBranches } from '@/server/public-support'
import { getPlanEnquiryContext, getPublishedOpenGroups, getPublishedPlans } from '@/server/public-plans'
import { isPublicLocale, type PublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { comfortLabel, goalLabel } from '@/lib/plan-labels'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { PlanDisclosureKey, PublicPlan } from '@/server/public-plans'

const value = (input: string | string[] | undefined) => typeof input === 'string' ? input : undefined
const allowedGoals = new Set(['monthly-savings', 'planned-expense', 'general'])
const allowedComfort = new Set(['starting', 'regular', 'flexible'])
const disclosureLabels: Record<PublicLocale, Record<PlanDisclosureKey, string>> = {
  en: { frequency: 'Frequency', duration: 'Duration', groupSize: 'Group size', auctionMethod: 'Auction method', commissionCharges: 'Charges', securityEligibility: 'Security / eligibility', agreementParticulars: 'Agreement details' },
  ta: { frequency: 'பங்களிப்பு இடைவெளி', duration: 'காலம்', groupSize: 'குழு அளவு', auctionMethod: 'ஏல முறை', commissionCharges: 'கட்டணங்கள்', securityEligibility: 'பாதுகாப்பு / தகுதி', agreementParticulars: 'ஒப்பந்த விவரங்கள்' },
}
function PlanDisclosures({ plan, locale }: { plan: PublicPlan; locale: PublicLocale }) {
  return <dl className="plan-disclosures" data-qa="plan-disclosures">{(Object.keys(disclosureLabels.en) as PlanDisclosureKey[]).map((key) => {
    const disclosure = plan.disclosures[key]
    return <div key={key}><dt>{disclosureLabels[locale][key]}</dt><dd data-qa={`plan-disclosure-${key}-${disclosure.state}`}>{disclosure.state === 'available' ? disclosure.value : (locale === 'ta' ? 'விவரங்களுக்கு கிளையை அணுகவும்' : 'Ask the branch for details')}</dd></div>
  })}</dl>
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale } = await params; return isPublicLocale(locale) ? publicPageMetadata(locale, 'plans') : {} }

export default async function PlansPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  if (!isPublicLocale(locale)) notFound()
  const goal = value(query.goal); const comfort = value(query.comfort); const selectedKey = value(query.plan)
  const filters = { goal: goal && allowedGoals.has(goal) ? goal : undefined, comfort: comfort && allowedComfort.has(comfort) ? comfort : undefined }
  const readers = await getPublicReaders(locale)
  const [page, allPlans] = await Promise.all([getPublishedPage(readers.content, locale, 'plans'), getPublishedPlans(readers.plans, locale, filters)])
  const everyPlan = await getPublishedPlans(readers.plans, locale)
  const [openGroups, branches] = await Promise.all([getPublishedOpenGroups(readers.plans, everyPlan), getPublicBranches(readers.support, locale)])
  const callPhone = branches[0]?.verifiedContactAvailable ? branches[0].phone : undefined
  const selection = getPlanEnquiryContext(everyPlan, selectedKey)
  if (!page || page.availability === 'approvalPending') return <PageFrame pageKey="plans" state="empty"><RouteState kind={page?.availability === 'approvalPending' ? 'approval-pending' : 'empty'} locale={locale} routeKey="plans" titleLevel={1} /></PageFrame>
  return <PageFrame pageKey="plans"><SampleLabel locale={locale} /><h1>{page.title}</h1><p className="page-lead">{page.description}</p><OpenGroups locale={locale} groups={openGroups} phone={callPhone} /><form className="filter-form" method="get" data-qa="plans-filter"><label> {locale === 'ta' ? 'நோக்கம்' : 'Goal'}<select name="goal" defaultValue={filters.goal ?? ''}><option value="">{locale === 'ta' ? 'அனைத்து நோக்கங்களும்' : 'All goals'}</option><option value="monthly-savings">{goalLabel('monthly-savings', locale)}</option><option value="planned-expense">{goalLabel('planned-expense', locale)}</option><option value="general">{goalLabel('general', locale)}</option></select></label><label>{locale === 'ta' ? 'வசதிநிலை' : 'Comfort level'}<select name="comfort" defaultValue={filters.comfort ?? ''}><option value="">{locale === 'ta' ? 'அனைத்து வகைகளும்' : 'All categories'}</option><option value="starting">{comfortLabel('starting', locale)}</option><option value="regular">{comfortLabel('regular', locale)}</option><option value="flexible">{comfortLabel('flexible', locale)}</option></select></label><Button type="submit" variant="outline">{locale === 'ta' ? 'பயன்படுத்து' : 'Apply'}</Button><Link className="reset-link" href={routeHref(locale, 'plans')}>{locale === 'ta' ? 'மீட்டமை' : 'Reset'}</Link></form>{selection ? <aside className="context-note" data-qa="plan-context">{locale === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட திட்டம்: ' : 'Selected plan: '}{selection.name}. {locale === 'ta' ? 'இது தகுதி அல்லது பரிந்துரை அல்ல.' : 'This is not eligibility or a recommendation.'}<Button asChild variant="outline"><Link href={`${routeHref(locale, 'contact')}?plan=${encodeURIComponent(selection.stableKey)}`}>{locale === 'ta' ? 'விசாரிக்கவும்' : 'Continue to contact'}</Link></Button></aside> : null}{allPlans.length ? <div className="card-grid plan-grid">{allPlans.map((plan) => <article className="info-card" key={plan.stableKey}><h2>{plan.name}</h2><p>{goalLabel(plan.goal, locale)}</p><p>{plan.disclosureSummary}</p><PlanDisclosures plan={plan} locale={locale} /><Button asChild variant="outline"><Link href={`${routeHref(locale, 'plans')}?plan=${encodeURIComponent(plan.stableKey)}`}>{locale === 'ta' ? 'இந்தத் திட்டத்தைத் தேர்ந்தெடுக்கவும்' : 'Select this plan'}</Link></Button></article>)}</div> : <RouteState kind="empty" locale={locale} routeKey="plans" />}</PageFrame>
}
