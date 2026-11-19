import { describe, expect, it } from 'vitest'
import { getLegalDocument, getPublicBranches, getPublishedFaqs } from './public-support'
const production = { _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', isMock: false }
const reader = { findBranches: async () => [{ ...production, name: 'Branch', locality: 'Thiruverkadu', directionsStatus: 'available', contactStatus: 'pending' }], findFaqs: async () => [{ ...production, stableKey: 'faq-1', question: 'What?', answer: 'Sample answer' }], findLegal: async ({ locale }: { locale: string }) => locale === 'ta' ? { ...production, tamilReviewStatus: 'pending' } : { ...production, documentStatus: 'approved-preview', title: 'Privacy' } }
describe('public support', () => { it('makes missing contacts inert', async () => { expect((await getPublicBranches(reader, 'en'))[0].verifiedContactAvailable).toBe(false) }); it('returns allowlisted FAQ and Tamil legal pending state', async () => { expect(await getPublishedFaqs(reader, 'en')).toEqual([{ id: 'faq-1', question: 'What?', answer: 'Sample answer', category: undefined }]); expect(await getLegalDocument(reader, 'ta', 'privacy')).toEqual({ status: 'pending', kind: 'privacy' }) }) })

describe('public branch contact', () => {
  const contact = { phone: '+91 97901 93052', email: 'office@example.invalid', openingHours: 'Mon-Sat' }
  const branchReader = (contactStatus: string) => ({ ...reader, findBranches: async () => [{ ...production, name: 'Branch', locality: 'Thiruverkadu', directionsStatus: 'pending', contactStatus, ...contact }] })
  it('exposes phone, email and hours only when the branch contact is verified', async () => {
    expect((await getPublicBranches(branchReader('verified'), 'en'))[0]).toMatchObject({ verifiedContactAvailable: true, ...contact })
    expect((await getPublicBranches(branchReader('pending'), 'en'))[0]).not.toHaveProperty('phone')
  })
})
