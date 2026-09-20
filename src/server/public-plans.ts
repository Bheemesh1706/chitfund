import type { PublicLocale } from './route-registry'

export type PublicPlan = { id: string; stableKey: string; name: string; goal: string; status: 'sample' | 'pending'; disclosureSummary?: string; enquiryContext?: string }
export type PlanFilters = { goal?: string; comfort?: string }
export type PlanReader = { findPlans(args: { locale: PublicLocale }): Promise<Record<string, unknown>[]> }

const text = (value: unknown) => typeof value === 'string' && value.trim() ? value : undefined
const matches = (plan: Record<string, unknown>, filters: PlanFilters) => (!filters.goal || plan.goal === filters.goal) && (!filters.comfort || plan.comfort === filters.comfort)

export async function getPublishedPlans(reader: PlanReader, locale: PublicLocale, filters: PlanFilters = {}): Promise<PublicPlan[]> {
  const plans = await reader.findPlans({ locale })
  return plans.flatMap((plan) => {
    if (plan._status !== 'published' || plan.publisherApproval !== 'approved' || !matches(plan, filters)) return []
    const id = text(plan.id); const stableKey = text(plan.stableKey); const name = text(plan.name); const goal = text(plan.goal)
    if (!id || !stableKey || !name || !goal) return []
    const status = plan.sampleStatus === 'pending' ? 'pending' : 'sample'
    return [{ id, stableKey, name, goal, status, disclosureSummary: text(plan.summary), enquiryContext: text(plan.enquiryContext) }]
  })
}

/** Safe selection context only; it never derives suitability, eligibility or a recommendation. */
export function getPlanEnquiryContext(plans: readonly PublicPlan[], stableKey: string | undefined): Pick<PublicPlan, 'id' | 'stableKey' | 'name' | 'enquiryContext'> | undefined {
  return stableKey ? plans.find((plan) => plan.stableKey === stableKey) : undefined
}
