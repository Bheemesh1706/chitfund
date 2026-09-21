import { describe, expect, it } from 'vitest'
import { isApprovedPreviewDocument, isProductionPublicDocument, isPubliclyVisibleDocument } from './public-visibility'

describe('public visibility boundary', () => {
  it('accepts only explicit approved preview fixtures or approved production documents', () => {
    expect(isApprovedPreviewDocument({ isMock: true, publicationTarget: 'preview', approvedForPreview: true, _status: 'draft' })).toBe(true)
    expect(isApprovedPreviewDocument({ isMock: true, publicationTarget: 'preview', approvedForPreview: false })).toBe(false)
    expect(isProductionPublicDocument({ _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', isMock: false })).toBe(true)
    expect(isPubliclyVisibleDocument({ _status: 'published', publisherApproval: 'approved', publicationTarget: 'preview', isMock: false })).toBe(false)
    const previewDraft = { isMock: true, publicationTarget: 'preview', approvedForPreview: true, _status: 'draft' }
    expect(isPubliclyVisibleDocument(previewDraft, 'preview')).toBe(true)
    expect(isPubliclyVisibleDocument(previewDraft, 'production')).toBe(false)
    expect(isProductionPublicDocument({ _status: 'published', publisherApproval: 'approved', publicationTarget: 'production', isMock: true })).toBe(false)
  })
})
