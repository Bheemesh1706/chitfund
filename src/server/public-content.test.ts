import { describe, expect, it } from 'vitest'
import { getPublishedPage, getSiteShell, type ContentReader } from './public-content'

const visiblePreview = { isMock: true, publicationTarget: 'preview', approvedForPreview: true }
function reader(page: Record<string, unknown> | null): ContentReader { return { findPage: async () => page, getGlobal: async ({ slug }) => slug === 'site-settings' ? { ...visiblePreview, demoBanner: 'Sample', seoDefaults: { titleSuffix: 'Chits' }, privatePhone: 'do-not-leak' } : { ...visiblePreview, primaryItems: [{ label: 'About', routeKey: 'about', secret: 'do-not-leak' }], footerItems: [] } } }
describe('public content DTOs', () => {
  it('serializes an allowlist only, never draft or governance fields', async () => {
    const result = await getPublishedPage(reader({ _status: 'published', publisherApproval: 'approved', publicationTarget: 'preview', isMock: true, approvedForPreview: true, title: 'Sample', description: 'Info', blocks: [{ type: 'copy' }], owner: 'private', sourceReference: 'private', legalReviewStatus: 'approved' }), 'en', 'home')
    expect(result).toEqual({ availability: 'available', slug: 'home', title: 'Sample', description: 'Info', blocks: [{ type: 'copy' }], isMock: true, approvalStatus: 'approved-preview' })
  })
  it('does not serialize drafts', async () => { expect(await getPublishedPage(reader({ _status: 'draft', publisherApproval: 'approved', title: 'Draft' }), 'en', 'home')).toBeNull() })
  it('returns explicit approval pending for missing regulated Tamil', async () => { expect(await getPublishedPage(reader({ _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', contentClassification: 'regulatory', title: '' }), 'ta', 'legal-privacy')).toEqual({ availability: 'approvalPending', routeKey: 'legal-privacy', locale: 'ta' }) })
  it('serializes the site shell from explicit fields only', async () => { expect(await getSiteShell(reader(null), 'en')).toEqual({ locale: 'en', demoBanner: 'Sample', nav: [{ label: 'About', routeKey: 'about' }], footer: [], seo: { titleSuffix: 'Chits', description: undefined } }) })
  it('does not expose approved preview globals through the production serialization boundary', async () => {
    expect(await getPublishedPage(reader({ ...visiblePreview, title: 'Preview page' }), 'en', 'home', 'production')).toBeNull()
    expect(await getSiteShell(reader(null), 'en', 'production')).toEqual({ locale: 'en', demoBanner: undefined, nav: [], footer: [], seo: { titleSuffix: undefined, description: undefined } })
  })
})
