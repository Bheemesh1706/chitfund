/**
 * A public serializer may emit either a production-approved document or a
 * deliberately marked local/preview fixture.  The Payload adapter is solely
 * responsible for selecting preview fixtures and never does so in production.
 */
export function isProductionPublicDocument(document: Record<string, unknown>): boolean {
  return document._status === 'published' && document.publisherApproval === 'approved' && document.publicationTarget === 'production'
}

export function isApprovedPreviewDocument(document: Record<string, unknown>): boolean {
  return document.isMock === true && document.publicationTarget === 'preview' && document.approvedForPreview === true
}

export function isPubliclyVisibleDocument(document: Record<string, unknown>): boolean {
  return isProductionPublicDocument(document) || isApprovedPreviewDocument(document)
}
