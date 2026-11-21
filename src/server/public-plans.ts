import type { PublicLocale } from './route-registry'
import { isPubliclyVisibleDocument } from './public-visibility'
import { env, type AppEnvironment } from './env'

export type PlanDisclosureKey = 'frequency' | 'duration' | 'groupSize' | 'auctionMethod' | 'commissionCharges' | 'securityEligibility' | 'agreementParticulars'
export type PublicPlanDisclosure = { state: 'available' | 'pending'; value?: string }
export type PublicPlan = { id: string; stableKey: string; name: string; goal: string; status: 'sample' | 'pending'; disclosureSummary?: string; disclosures: Record<PlanDisclosureKey, PublicPlanDisclosure>; enquiryContext?: string }
export type PlanFilters = { goal?: string; comfort?: string }
export type PlanReader = { findPlans(args: { locale: PublicLocale }): Promise<Record<string, unknown>[]> }

const text = (value: unknown) => typeof value === 'string' && value.trim() ? value : undefined
const identifier = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? String(value) : text(value)
const matches = (plan: Record<string, unknown>, filters: PlanFilters) => (!filters.goal || plan.goal === filters.goal) && (!filters.comfort || plan.comfort === filters.comfort)
const disclosureKeys: readonly PlanDisclosureKey[] = ['frequency', 'duration', 'groupSize', 'auctionMethod', 'commissionCharges', 'securityEligibility', 'agreementParticulars']
const disclosures = (plan: Record<string, unknown>): Record<PlanDisclosureKey, PublicPlanDisclosure> => Object.fromEntries(disclosureKeys.map((key) => {
  const value = text(plan[key])
  return [key, value ? { state: 'available', value } : { state: 'pending' }]
})) as Record<PlanDisclosureKey, PublicPlanDisclosure>

export async function getPublishedPlans(reader: PlanReader, locale: PublicLocale, filters: PlanFilters = {}, appEnv: AppEnvironment = env.appEnv): Promise<PublicPlan[]> {
  const plans = await reader.findPlans({ locale })
  const visiblePlans: PublicPlan[] = plans.flatMap((plan) => {
    if (!isPubliclyVisibleDocument(plan, appEnv) || !matches(plan, filters)) return []
    const id = identifier(plan.id); const stableKey = text(plan.stableKey); const name = text(plan.name); const goal = text(plan.goal)
    if (!id || !stableKey || !name || !goal) return []
    const status = plan.sampleStatus === 'pending' ? 'pending' : 'sample'
    return [{ id, stableKey, name, goal, status, disclosureSummary: text(plan.summary), disclosures: disclosures(plan), enquiryContext: text(plan.enquiryContext) }]
  })
  return visiblePlans.sort((left, right) => left.stableKey.localeCompare(right.stableKey, 'en', { numeric: true }))
}

/** Safe selection context only; it never derives suitability, eligibility or a recommendation. */
export function getPlanEnquiryContext(plans: readonly PublicPlan[], stableKey: string | undefined): Pick<PublicPlan, 'id' | 'stableKey' | 'name' | 'enquiryContext'> | undefined {
  return stableKey ? plans.find((plan) => plan.stableKey === stableKey) : undefined
}

/**
 * Open-group notice (owner decision 2026-11-21). Public output is a fixed allowlist: which plan, its monthly
 * contribution text, the start month and one of two statuses. It never carries seat counts or availability numbers.
 */
export type OpenGroupStatus = 'seats_available' | 'full'
export type PublicOpenGroup = { stableKey: string; planStableKey: string; planName: string; monthlyContribution?: string; status: OpenGroupStatus; startsOn?: string }
export type OpenGroupReader = { findOpenGroups(): Promise<Record<string, unknown>[]> }

const openGroupStatuses: readonly OpenGroupStatus[] = ['seats_available', 'full']

export async function getPublishedOpenGroups(reader: OpenGroupReader, plans: readonly PublicPlan[], appEnv: AppEnvironment = env.appEnv): Promise<PublicOpenGroup[]> {
  const groups = await reader.findOpenGroups()
  const result: PublicOpenGroup[] = groups.flatMap((group) => {
    if (!isPubliclyVisibleDocument(group, appEnv)) return []
    const status = openGroupStatuses.find((candidate) => candidate === group.enrollmentStatus)
    const stableKey = text(group.stableKey)
    const planId = identifier(group.plan && typeof group.plan === 'object' ? (group.plan as Record<string, unknown>).id : group.plan)
    const plan = plans.find((candidate) => candidate.id === planId)
    if (!status || !stableKey || !plan) return []
    const start = typeof group.startsOn === 'string' && !Number.isNaN(new Date(group.startsOn).getTime()) ? group.startsOn : undefined
    return [{ stableKey, planStableKey: plan.stableKey, planName: plan.name, monthlyContribution: plan.disclosures.frequency.value, status, startsOn: start }]
  })
  return result.sort((left, right) => left.planStableKey.localeCompare(right.planStableKey, 'en', { numeric: true }))
}

/** Month and year in Asia/Kolkata, e.g. "December 2026" / "டிசம்பர் 2026". */
export function formatGroupStart(startsOn: string, locale: PublicLocale): string {
  return new Intl.DateTimeFormat(locale === 'ta' ? 'ta-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(startsOn))
}
