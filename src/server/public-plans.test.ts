import { describe, expect, it } from 'vitest'
import { formatGroupStart, getPlanEnquiryContext, getPublishedOpenGroups, getPublishedPlans } from './public-plans'
const reader = { findPlans: async () => [{ id: 1, stableKey: 'p-1', _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', name: 'Sample plan', goal: 'monthly-savings', comfort: 'starting', sampleStatus: 'sample', summary: 'Pending verification', frequency: 'Monthly', enquiryContext: 'Sample context', owner: 'private' }, { id: 2, stableKey: 'draft', _status: 'draft', publisherApproval: 'approved', name: 'No', goal: 'general' }] }
describe('public plans', () => {
  it('filters display only and emits only explicit public disclosures', async () => {
    const [plan] = await getPublishedPlans(reader, 'en', { goal: 'monthly-savings' })
    expect(plan).toMatchObject({ id: '1', stableKey: 'p-1', name: 'Sample plan', goal: 'monthly-savings', status: 'sample', disclosureSummary: 'Pending verification', enquiryContext: 'Sample context', disclosures: { frequency: { state: 'available', value: 'Monthly' }, duration: { state: 'pending' }, groupSize: { state: 'pending' }, auctionMethod: { state: 'pending' }, commissionCharges: { state: 'pending' }, securityEligibility: { state: 'pending' }, agreementParticulars: { state: 'pending' } } })
    expect(plan.disclosures).not.toHaveProperty('latePaymentImplications')
    expect(plan).not.toHaveProperty('owner')
  })
  it('discards unknown enquiry context', async () => { expect(getPlanEnquiryContext(await getPublishedPlans(reader, 'en'), 'missing')).toBeUndefined() })
})

describe('public open groups', () => {
  const published = { _status: 'published', publisherApproval: 'approved', publicationTarget: 'production' }
  const planReader = { findPlans: async () => [{ id: 1, stableKey: 'p-1', ...published, name: '₹1 lakh chit', goal: 'general', frequency: '₹5,000 monthly' }, { id: 2, stableKey: 'p-10', ...published, name: '₹20 lakh chit', goal: 'general', frequency: '₹1,00,000 monthly' }] }
  const group = (extra: Record<string, unknown>) => ({ ...published, stableKey: 'g', plan: 1, enrollmentStatus: 'seats_available', startsOn: '2026-11-30T18:30:00.000Z', ...extra })
  it('emits only the allowlisted label data, with no seat count or private fields', async () => {
    const plans = await getPublishedPlans(planReader, 'en')
    const result = await getPublishedOpenGroups({ findOpenGroups: async () => [group({ seatsLeft: 3, owner: 'private', approvalNotes: 'x' })] }, plans, 'production')
    expect(result).toEqual([{ stableKey: 'g', planStableKey: 'p-1', planName: '₹1 lakh chit', monthlyContribution: '₹5,000 monthly', status: 'seats_available', startsOn: '2026-11-30T18:30:00.000Z' }])
  })
  it('reflects staff marking a group full, and drops unpublished, status-less, unknown-status or plan-less groups', async () => {
    const plans = await getPublishedPlans(planReader, 'en')
    const reader = { findOpenGroups: async () => [group({ stableKey: 'full', enrollmentStatus: 'full' }), group({ stableKey: 'draft', _status: 'draft' }), group({ stableKey: 'none', enrollmentStatus: null }), group({ stableKey: 'odd', enrollmentStatus: 'waitlist' }), group({ stableKey: 'orphan', plan: 99 }), group({ stableKey: 'populated', plan: { id: 2 } })] }
    const result = await getPublishedOpenGroups(reader, plans, 'production')
    expect(result.map((item) => [item.stableKey, item.status])).toEqual([['full', 'full'], ['populated', 'seats_available']])
  })
  it('formats the start month in Asia/Kolkata in both languages', () => {
    expect(formatGroupStart('2026-11-30T18:30:00.000Z', 'en')).toBe('December 2026')
    expect(formatGroupStart('2026-11-30T18:30:00.000Z', 'ta')).toContain('2026')
  })
})
