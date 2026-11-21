import { describe, expect, it } from 'vitest'
import { buildSitemapEntries, latestUpdate } from './sitemap-entries'
import type { PublicReaders } from './public-readers'

const fallbackDate = new Date('2030-01-01T00:00:00.000Z')
const approved = { _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', isMock: false }
const doc = (extra: Record<string, unknown>) => ({ ...approved, ...extra })

type Fixture = { pages?: Record<string, unknown>[]; branches?: Record<string, unknown>[]; faqs?: Record<string, unknown>[]; auctions?: Record<string, unknown>[]; legal?: Record<string, unknown>[] }
function readers(fixture: Fixture): (locale: 'en' | 'ta') => Promise<PublicReaders> {
  return async () => ({
    content: { findPage: async ({ slug }) => fixture.pages?.find((page) => page.slug === slug) ?? null, getGlobal: async () => null },
    plans: { findPlans: async () => [], findOpenGroups: async () => [] },
    auctions: { findAuctions: async () => fixture.auctions ?? [], findPublicGroupReferences: async () => [] },
    support: { findBranches: async () => fixture.branches ?? [], findFaqs: async () => fixture.faqs ?? [], findLegal: async ({ kind }) => fixture.legal?.find((item) => item.kind === kind) ?? null },
  })
}
const build = (fixture: Fixture, appEnv: 'production' | 'local' = 'production') => buildSitemapEntries({ siteUrl: 'https://chits.fund', appEnv, fallbackDate, getReaders: readers(fixture) })

describe('buildSitemapEntries', () => {
  it('lists only contact when nothing is approved, dated by the fallback', async () => {
    expect(await build({})).toEqual([
      { url: 'https://chits.fund/en/contact', lastModified: fallbackDate },
      { url: 'https://chits.fund/ta/contact', lastModified: fallbackDate },
    ])
  })

  it('uses each record\'s own update time and omits unapproved or mock records', async () => {
    const entries = await build({
      pages: [doc({ slug: 'home', title: 'Home', updatedAt: '2026-11-01T10:00:00.000Z' }), doc({ slug: 'about', title: 'About', updatedAt: '2026-10-01T10:00:00.000Z', publisherApproval: 'pending' }), doc({ slug: 'plans', title: 'Plans', updatedAt: '2026-11-05T10:00:00.000Z', isMock: true })],
      faqs: [doc({ stableKey: 'a', question: 'Q', answer: 'A', updatedAt: '2026-11-02T00:00:00.000Z' }), doc({ stableKey: 'b', question: 'Q2', answer: 'A2', updatedAt: '2026-11-09T00:00:00.000Z' })],
    })
    const byUrl = Object.fromEntries(entries.map((entry) => [entry.url, entry.lastModified]))
    expect(byUrl['https://chits.fund/en']).toEqual(new Date('2026-11-01T10:00:00.000Z'))
    expect(byUrl['https://chits.fund/en/faqs']).toEqual(new Date('2026-11-09T00:00:00.000Z'))
    expect(byUrl).not.toHaveProperty('https://chits.fund/en/about')
    expect(byUrl).not.toHaveProperty('https://chits.fund/en/plans')
    expect(byUrl).not.toHaveProperty('https://chits.fund/en/branch')
  })

  it('omits a legal page that is pending, bodiless, or lacks approved Tamil, and keeps approved ones per locale', async () => {
    const entries = await build({
      legal: [
        doc({ kind: 'privacy', title: 'Privacy', body: 'Text', documentStatus: 'published', tamilReviewStatus: 'approved', updatedAt: '2026-11-03T00:00:00.000Z' }),
        doc({ kind: 'terms', title: 'Terms', body: 'Text', documentStatus: 'pending', updatedAt: '2026-11-03T00:00:00.000Z' }),
        doc({ kind: 'grievance', title: 'Grievance', documentStatus: 'published', updatedAt: '2026-11-03T00:00:00.000Z' }),
      ],
    })
    const urls = entries.map((entry) => entry.url)
    expect(urls).toContain('https://chits.fund/en/legal/privacy')
    expect(urls).not.toContain('https://chits.fund/en/legal/terms')
    expect(urls).not.toContain('https://chits.fund/en/legal/grievance')
    // The fixture's privacy record has Tamil approved, so its Tamil page is listed; terms and grievance are not.
    expect(urls.filter((url) => url.includes('/ta/legal/'))).toEqual(['https://chits.fund/ta/legal/privacy'])
  })

  it('includes the three auction pages only when a visible auction exists', async () => {
    const withAuction = await build({ auctions: [doc({ updatedAt: '2026-11-10T00:00:00.000Z' })] })
    expect(withAuction.map((entry) => entry.url)).toEqual(expect.arrayContaining(['https://chits.fund/en/auctions', 'https://chits.fund/en/auctions/current', 'https://chits.fund/en/auctions/upcoming']))
    const mockOnly = await build({ auctions: [{ ...approved, isMock: true, updatedAt: '2026-11-10T00:00:00.000Z' }] })
    expect(mockOnly.map((entry) => entry.url)).not.toContain('https://chits.fund/en/auctions')
  })
})

describe('Tamil legal pages in the sitemap (D-074)', () => {
  const legal = (tamilReviewStatus: string) => [doc({ kind: 'privacy', title: 'Privacy', body: 'Text', documentStatus: 'published', tamilReviewStatus, updatedAt: '2026-11-03T00:00:00.000Z' })]
  it('lists the Tamil page only once Tamil is approved', async () => {
    expect((await build({ legal: legal('pending') })).map((entry) => entry.url)).not.toContain('https://chits.fund/ta/legal/privacy')
    expect((await build({ legal: legal('approved') })).map((entry) => entry.url)).toContain('https://chits.fund/ta/legal/privacy')
  })
})

describe('latestUpdate', () => {
  it('ignores missing and invalid dates', () => {
    expect(latestUpdate([{}, { updatedAt: 'nope' }, null])).toBeUndefined()
    expect(latestUpdate([{ updatedAt: '2026-01-01T00:00:00.000Z' }, { updatedAt: '2026-02-01T00:00:00.000Z' }])).toEqual(new Date('2026-02-01T00:00:00.000Z'))
  })
})
