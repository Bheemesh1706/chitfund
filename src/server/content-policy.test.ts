import { describe, expect, it } from 'vitest'
import { assertContentPolicy, checkContentPolicy, type ContentPolicyCandidate } from './content-policy'

const approvedProduction: ContentPolicyCandidate = { collection: 'pages', stableKey: 'page:approved', data: { isMock: false, publicationTarget: 'production', owner: 'content-owner', sourceReference: 'approved source', publisherApproval: 'approved', approvedForPreview: true, previewLabel: 'Preview reviewed', title: { en: 'Approved', ta: 'அங்கீகரிக்கப்பட்டது' } } }

describe('content release policy', () => {
  it('accepts a complete production candidate', () => expect(checkContentPolicy([approvedProduction], 'production', new Date('2026-09-19T04:30:00Z'))).toEqual([]))
  it('rejects mock, placeholder, approval, ownership, source, expiry, action URL and linked media failures without exposing content', () => {
    const candidate: ContentPolicyCandidate = { collection: 'legal-documents', stableKey: 'legal:unsafe', data: { ...approvedProduction.data, isMock: true, publicationTarget: 'preview', owner: '', sourceReference: '', publisherApproval: 'pending', tamilReviewStatus: 'pending', expiresAt: '2026-09-18T00:00:00Z', title: '[[PLACEHOLDER:LEGAL:title]]', link: 'mailto:preview@example.invalid' }, linkedMedia: [{ collection: 'media', stableKey: 'media:unsafe', data: { ...approvedProduction.data, isMock: true, alt: 'Sample', rightsStatus: 'pending' } }] }
    const issues = checkContentPolicy([candidate], 'production', new Date('2026-09-19T04:30:00Z'))
    expect(issues).toEqual(expect.arrayContaining([{ stableKey: 'legal:unsafe', code: 'mock-content' }, { stableKey: 'legal:unsafe', code: 'placeholder-token' }, { stableKey: 'legal:unsafe', code: 'owner-missing' }, { stableKey: 'legal:unsafe', code: 'source-reference-missing' }, { stableKey: 'legal:unsafe', code: 'publisher-approval-missing' }, { stableKey: 'legal:unsafe', code: 'verification-expired' }, { stableKey: 'legal:unsafe', code: 'regulated-tamil-unapproved' }, { stableKey: 'media:unsafe', code: 'mock-content' }]))
    expect(() => assertContentPolicy([candidate], 'production', new Date('2026-09-19T04:30:00Z'))).toThrow('legal:unsafe:mock-content')
  })
  it('requires a visible preview label and approval for preview candidates', () => {
    const issues = checkContentPolicy([{ ...approvedProduction, stableKey: 'page:preview', data: { ...approvedProduction.data, publicationTarget: 'preview', approvedForPreview: false, previewLabel: '', title: { en: 'Approved', ta: 'அங்கீகரிக்கப்பட்டது' } } }], 'preview')
    expect(issues).toEqual(expect.arrayContaining([{ stableKey: 'page:preview', code: 'preview-approval-missing' }, { stableKey: 'page:preview', code: 'preview-label-missing' }]))
  })
  it('allows only an approved Google Maps directionsUrl; any other URL stays blocked', () => {
    const at = (data: Record<string, unknown>) => checkContentPolicy([{ ...approvedProduction, data: { ...approvedProduction.data, ...data } }], 'production', new Date('2026-09-19T04:30:00Z')).map((issue) => issue.code)
    expect(at({ directionsUrl: 'https://maps.app.goo.gl/abc' })).toEqual([])
    expect(at({ branch: { directionsUrl: 'https://maps.app.goo.gl/abc' } })).toEqual([])
    expect(at({ directionsUrl: 'https://example.com/x' })).toContain('unverified-contact-or-action-url')
    expect(at({ website: 'https://maps.app.goo.gl/abc' })).toContain('unverified-contact-or-action-url')
  })
  it('blocks unresolved CA/owner confirmation markers in production only', () => {
    const at = (target: 'preview' | 'production', body: string) => checkContentPolicy([{ ...approvedProduction, data: { ...approvedProduction.data, ...(target === 'preview' ? { publicationTarget: 'preview', isMock: true } : {}), body } }], target, new Date('2026-09-19T04:30:00Z')).map((issue) => issue.code)
    expect(at('production', 'Registrar: [[CA to confirm: name and address]]')).toContain('unresolved-confirmation-marker')
    expect(at('production', 'Audit: [[Owner to confirm: audit date]]')).toContain('unresolved-confirmation-marker')
    expect(at('production', 'Registrar: Example Registrar')).not.toContain('unresolved-confirmation-marker')
    expect(at('preview', 'Registrar: [[CA to confirm: name and address]]')).not.toContain('unresolved-confirmation-marker')
  })
})
