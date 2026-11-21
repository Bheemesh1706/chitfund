import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PageFrame } from '@/components/site/page-frame'
import { RouteState } from '@/components/site/route-state'
import { routeHref } from '@/components/site/site-routes'
import { getPublicReaders } from '@/server/public-readers'
import { getPublishedPage } from '@/server/public-content'
import { OpenGroups } from '@/components/public/open-groups'
import { getPublicBranches } from '@/server/public-support'
import { getPlanEnquiryContext, getPublishedOpenGroups, getPublishedPlans } from '@/server/public-plans'
import { isPublicLocale } from '@/server/route-registry'
import { publicPageMetadata } from '@/lib/public-metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { PlanDisclosureKey, PublicPlan } from '@/server/public-plans'

const value = (input: string | string[] | undefined) => typeof input === 'string' ? input : undefined
const allowedGoals = new Set(['monthly-savings', 'planned-expense', 'general'])
const allowedComfort = new Set(['starting', 'regular', 'flexible'])
const disclosureLabels: Record<PlanDisclosureKey, string> = { frequency: 'Frequency', duration: 'Duration', groupSize: 'Group size', auctionMethod: 'Auction method', commissionCharges: 'Charges', securityEligibility: 'Security / eligibility', agreementParticulars: 'Agreement particulars' }
function PlanDisclosures({ plan, locale }: { plan: PublicPlan; locale: string }) {
  return <dl className="plan-disclosures" data-qa="plan-disclosures">{(Object.keys(disclosureLabels) as PlanDisclosureKey[]).map((key) => {
    const disclosure = plan.disclosures[key]
    return <div key={key}><dt>{disclosureLabels[key]}</dt><dd data-qa={`plan-disclosure-${key}-${disclosure.state}`}>{disclosure.state === 'available' ? disclosure.value : (locale === 'ta' ? 'விவரம் சரிபார்ப்புக்காக காத்திருக்கிறது' : 'Details pending verification')}</dd></div>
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
  if (!page || page.availability === 'approvalPending') return <PageFrame pageKey="plans" state="empty"><RouteState kind={page?.availability === 'approvalPending' ? 'approval-pending' : 'empty'} locale={locale} routeKey="plans" /></PageFrame>
  return <PageFrame pageKey="plans"><p className="sample-label">{locale === 'ta' ? 'மாதிரி உள்ளடக்கம் — முன்னோட்டத்திற்கு மட்டும்' : 'Sample content — preview only'}</p><h1>{page.title}</h1><p className="page-lead">{page.description}</p><OpenGroups locale={locale} groups={openGroups} phone={callPhone} /><form className="filter-form" method="get" data-qa="plans-filter"><label> {locale === 'ta' ? 'நோக்கம்' : 'Display goal'}<select name="goal" defaultValue={filters.goal ?? ''}><option value="">{locale === 'ta' ? 'அனைத்து வரைவு நோக்கங்களும்' : 'All draft goals'}</option><option value="monthly-savings">Monthly savings</option><option value="planned-expense">Planned expense</option><option value="general">General planning</option></select></label><label>{locale === 'ta' ? 'வசதிநிலை' : 'Display comfort'}<select name="comfort" defaultValue={filters.comfort ?? ''}><option value="">{locale === 'ta' ? 'அனைத்து வரைவு வகைகளும்' : 'All draft categories'}</option><option value="starting">Starting</option><option value="regular">Regular</option><option value="flexible">Flexible</option></select></label><Button type="submit" variant="outline">{locale === 'ta' ? 'பயன்படுத்து' : 'Apply'}</Button><Link className="reset-link" href={routeHref(locale, 'plans')}>{locale === 'ta' ? 'மீட்டமை' : 'Reset'}</Link></form>{selection ? <aside className="context-note" data-qa="plan-context">{locale === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட வரைவு திட்டம்: ' : 'Selected draft plan: '}{selection.name}. {locale === 'ta' ? 'இது தகுதி அல்லது பரிந்துரை அல்ல.' : 'This is not eligibility or a recommendation.'}<Button asChild variant="outline"><Link href={`${routeHref(locale, 'contact')}?plan=${encodeURIComponent(selection.stableKey)}`}>{locale === 'ta' ? 'விசாரிக்கவும்' : 'Continue to contact'}</Link></Button></aside> : null}{allPlans.length ? <div className="card-grid plan-grid">{allPlans.map((plan) => <article className="info-card" key={plan.stableKey}><h2>{plan.name}</h2><p>{plan.goal}</p><p>{plan.disclosureSummary}</p><PlanDisclosures plan={plan} locale={locale} /><span className="status-pill">{plan.status}</span><Button asChild variant="outline"><Link href={`${routeHref(locale, 'plans')}?plan=${encodeURIComponent(plan.stableKey)}`}>{locale === 'ta' ? 'இந்த வரைவைத் தேர்ந்தெடுக்கவும்' : 'Select this draft'}</Link></Button></article>)}</div> : <RouteState kind="empty" locale={locale} routeKey="plans" />}</PageFrame>
}
