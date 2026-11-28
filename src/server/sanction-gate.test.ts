import { describe, expect, it } from 'vitest'
import { applySanctionGate, gateFaq, gatePage, gatePlan, isSanctionGranted, type SanctionReaders } from './sanction-gate'
import { getPublishedFaqs, getPublicBranches } from './public-support'
import { getPublishedOpenGroups, getPublishedPlans } from './public-plans'
import { getPublishedPage } from './public-content'

const production = { _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', isMock: false }
const plan = (n: number, summary: string, name = `plan ${n}`) => ({ ...production, id: n, stableKey: `plan:sample-${n}`, name, goal: 'general', sampleStatus: 'pending', summary, enquiryContext: 'open context', frequency: '₹5,000 monthly' })
const openSummary = 'A group starting December 2026 has seats available — call to join.'
const base = (): SanctionReaders => ({
  content: { findPage: async ({ slug }) => ({ ...production, slug, title: 'Plans', description: 'Three groups starting December 2026 have seats available — call to join.', blocks: [{ id: 'b1', type: 'notice', text: 'open block' }], seo: { title: 'Plans', description: 'call to join' } }), getGlobal: async () => ({}) },
  plans: { findPlans: async () => [plan(1, openSummary, '₹1 lakh chit'), plan(2, 'Example only'), plan(3, openSummary, '₹3 lakh chit'), plan(10, openSummary, '₹20 lakh chit')], findOpenGroups: async () => [{ ...production, stableKey: 'g1', plan: 1, enrollmentStatus: 'seats_available', startsOn: '2026-11-30T18:30:00.000Z' }] },
  auctions: { findAuctions: async () => [], findPublicGroupReferences: async () => [] },
  support: { findBranches: async () => [], findFaqs: async () => ['faq:sample-3', 'faq:sample-4', 'faq:sample-6'].map((stableKey) => ({ ...production, stableKey, question: 'Q', answer: stableKey === 'faq:sample-4' ? 'Auction answer.' : 'Seats are available — call to join.' })), findLegal: async () => null },
})
const JOIN = /seats available|call to join|December 2026|open for subscription|இடங்கள் உள்ளன|சேர அழைக்கவும்|டிசம்பர்/i

describe('chit-sanction switch: reading the setting', () => {
  const visible = { ...production, chitSanctionGranted: true }
  it('is on only for a visible settings document with the box ticked', () => {
    expect(isSanctionGranted(visible, 'production')).toBe(true)
    expect(isSanctionGranted({ ...visible, chitSanctionGranted: false }, 'production')).toBe(false)
    expect(isSanctionGranted({ ...visible, chitSanctionGranted: 'true' }, 'production')).toBe(false)
    expect(isSanctionGranted({ chitSanctionGranted: true }, 'production')).toBe(false)
    expect(isSanctionGranted({ ...visible, publisherApproval: 'pending' }, 'production')).toBe(false)
    expect(isSanctionGranted(undefined, 'production')).toBe(false)
    expect(isSanctionGranted(null, 'local')).toBe(false)
    expect(isSanctionGranted({}, 'local')).toBe(false)
  })
})

describe('chit-sanction switch: off', () => {
  it('shows no open groups, even though the database still holds them', async () => {
    const readers = base()
    expect(await getPublishedOpenGroups(readers.plans, await getPublishedPlans(readers.plans, 'en'), 'production')).toHaveLength(1)
    const gated = applySanctionGate(readers, false, 'en')
    expect(await getPublishedOpenGroups(gated.plans, await getPublishedPlans(gated.plans, 'en'), 'production')).toEqual([])
  })
  for (const locale of ['en', 'ta'] as const) it(`has no join invitation in plans, the plans page or FAQs (${locale})`, async () => {
    const gated = applySanctionGate(base(), false, locale)
    const plans = await getPublishedPlans(gated.plans, locale, {}, 'production')
    expect(plans.map((item) => item.name)).toEqual(locale === 'ta' ? ['₹1 லட்சம் சீட்டு', 'plan 2', '₹3 லட்சம் சீட்டு', '₹20 லட்சம் சீட்டு'] : ['₹1 lakh chit', 'plan 2', '₹3 lakh chit', '₹20 lakh chit'])
    expect(plans[0].disclosureSummary).toContain(locale === 'ta' ? 'இந்தத் திட்டத்தில் தற்போது திறந்த குழு எதுவும் இல்லை.' : 'No group is open for this plan at present.')
    expect(JSON.stringify(plans.filter((item) => item.stableKey !== 'plan:sample-2'))).not.toMatch(/example|உதாரண/i)
    const page = await getPublishedPage(gated.content, locale, 'plans', 'production')
    const faqs = await getPublishedFaqs(gated.support, locale, undefined, 'production')
    expect(JSON.stringify({ plans, page, faqs })).not.toMatch(JOIN)
    expect(JSON.stringify(page)).toContain(locale === 'ta' ? 'சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் எங்கள் அனுமதி வழங்கப்பட்டதும் குழுக்கள் திறக்கப்படும்.' : 'Groups will open once our sanction under the Chit Funds Act, 1982 is granted.')
    expect(JSON.stringify(page)).not.toMatch(/example|உதாரண/i)
    expect(faqs.find((item) => item.id === 'faq:sample-4')!.answer).toBe('Auction answer.')
  })
  it('leaves the example plans, other pages and the other FAQs untouched', () => {
    const example = plan(2, 'Example only')
    expect(gatePlan(example, 'en')).toBe(example)
    const home = { slug: 'home', description: 'x' }
    expect(gatePage(home, 'en')).toBe(home)
    const faq = { stableKey: 'faq:sample-1', answer: 'a' }
    expect(gateFaq(faq, 'en')).toBe(faq)
  })
  it('does not disturb readers it does not gate', async () => {
    const readers = base()
    const gated = applySanctionGate(readers, false, 'en')
    expect(gated.auctions).toBe(readers.auctions)
    expect(await getPublicBranches(gated.support, 'en', 'production')).toEqual(await getPublicBranches(readers.support, 'en', 'production'))
  })
})

describe('chit-sanction switch: on', () => {
  it('returns the readers unchanged, so the open-group invitations return', async () => {
    const readers = base()
    const gated = applySanctionGate(readers, true, 'en')
    expect(gated).toBe(readers)
    const plans = await getPublishedPlans(gated.plans, 'en', {}, 'production')
    expect(plans[0].disclosureSummary).toBe(openSummary)
    expect(await getPublishedOpenGroups(gated.plans, plans, 'production')).toHaveLength(1)
    expect(JSON.stringify(await getPublishedPage(gated.content, 'en', 'plans', 'production'))).toMatch(/call to join/)
    expect(JSON.stringify(await getPublishedFaqs(gated.support, 'en', undefined, 'production'))).toMatch(/call to join/)
  })
})
