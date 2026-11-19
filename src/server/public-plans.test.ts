import { describe, expect, it } from 'vitest'
import { getPlanEnquiryContext, getPublishedPlans } from './public-plans'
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
