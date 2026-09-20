import type { AppEnvironment } from './env'

/** A public serializer may emit only the document class allowed by its environment. */
export function isProductionPublicDocument(document: Record<string, unknown>): boolean {
  return document._status === 'published' && document.publisherApproval === 'approved' && document.publicationTarget === 'production' && document.isMock !== true
}

export function isApprovedPreviewDocument(document: Record<string, unknown>): boolean {
  return document.isMock === true && document.publicationTarget === 'preview' && document.approvedForPreview === true
}

export function isPubliclyVisibleDocument(document: Record<string, unknown>, appEnv: AppEnvironment = 'local'): boolean {
  return isProductionPublicDocument(document) || (appEnv !== 'production' && isApprovedPreviewDocument(document))
}
