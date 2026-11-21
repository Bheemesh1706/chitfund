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

  it('exposes a directions link only when available and on an allowed Google Maps https URL', async () => {
    const withUrl = (directionsStatus: string, directionsUrl: string) => ({ ...reader, findBranches: async () => [{ ...production, name: 'Branch', locality: 'Thiruverkadu', directionsStatus, directionsUrl, contactStatus: 'pending' }] })
    expect((await getPublicBranches(withUrl('available', 'https://maps.app.goo.gl/abc'), 'en'))[0]).toMatchObject({ directionsStatus: 'available', directionsUrl: 'https://maps.app.goo.gl/abc' })
    for (const bad of [withUrl('pending', 'https://maps.app.goo.gl/abc'), withUrl('available', 'http://maps.app.goo.gl/abc'), withUrl('available', 'https://example.com/maps/abc')]) {
      expect((await getPublicBranches(bad, 'en'))[0]).toMatchObject({ directionsStatus: 'pending' })
      expect((await getPublicBranches(bad, 'en'))[0]).not.toHaveProperty('directionsUrl')
    }
  })
})

describe('Tamil legal gating (D-008, D-011, D-074)', () => {
  const tamil = (extra: Record<string, unknown>) => ({ findBranches: async () => [], findFaqs: async () => [], findLegal: async () => ({ ...production, kind: 'privacy', documentStatus: 'published', ...extra }) })
  it('returns the Tamil document only when Tamil is approved and a title and body exist', async () => {
    expect(await getLegalDocument(tamil({ title: 'தலைப்பு', body: 'உரை', tamilReviewStatus: 'approved' }), 'ta', 'privacy')).toMatchObject({ status: 'published', title: 'தலைப்பு', body: 'உரை' })
  })
  it('stays pending when Tamil review is pending, or the Tamil title or body is missing', async () => {
    for (const extra of [{ title: 'தலைப்பு', body: 'உரை', tamilReviewStatus: 'pending' }, { title: 'தலைப்பு', tamilReviewStatus: 'approved' }, { body: 'உரை', tamilReviewStatus: 'approved' }, { title: 'தலைப்பு', body: '   ', tamilReviewStatus: 'approved' }]) {
      expect(await getLegalDocument(tamil(extra), 'ta', 'privacy')).toEqual({ status: 'pending', kind: 'privacy' })
    }
  })
  it('never lets an unapproved or mock record through in production, even with Tamil approved', async () => {
    expect(await getLegalDocument(tamil({ title: 'தலைப்பு', body: 'உரை', tamilReviewStatus: 'approved', isMock: true }), 'ta', 'privacy', 'production')).toBeNull()
  })
})
