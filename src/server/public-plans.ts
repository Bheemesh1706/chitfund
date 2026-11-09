import type { PublicLocale } from './route-registry'
import { isPubliclyVisibleDocument } from './public-visibility'
import { env, type AppEnvironment } from './env'

export type PlanDisclosureKey = 'frequency' | 'duration' | 'groupSize' | 'auctionMethod' | 'commissionCharges' | 'securityEligibility' | 'latePaymentImplications' | 'agreementParticulars'
export type PublicPlanDisclosure = { state: 'available' | 'pending'; value?: string }
export type PublicPlan = { id: string; stableKey: string; name: string; goal: string; status: 'sample' | 'pending'; disclosureSummary?: string; disclosures: Record<PlanDisclosureKey, PublicPlanDisclosure>; enquiryContext?: string }
export type PlanFilters = { goal?: string; comfort?: string }
export type PlanReader = { findPlans(args: { locale: PublicLocale }): Promise<Record<string, unknown>[]> }

const text = (value: unknown) => typeof value === 'string' && value.trim() ? value : undefined
const identifier = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? String(value) : text(value)
const matches = (plan: Record<string, unknown>, filters: PlanFilters) => (!filters.goal || plan.goal === filters.goal) && (!filters.comfort || plan.comfort === filters.comfort)
const disclosureKeys: readonly PlanDisclosureKey[] = ['frequency', 'duration', 'groupSize', 'auctionMethod', 'commissionCharges', 'securityEligibility', 'latePaymentImplications', 'agreementParticulars']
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
