import { nextRevalidationPort, revalidatePublic, type PublishedPublicDocument, type RevalidationPort } from '@/server/revalidate'

type HookArgs = { doc: PublishedPublicDocument & { _status?: string; publisherApproval?: string }; collection: { slug: string }; req: { payload?: { logger?: { error(message: string): void } } } }

/** Runs after governance's beforeChange gate. A failed invalidation is visible to staff and never reported as live. */
export function createPublicRevalidationHook(port: RevalidationPort = nextRevalidationPort) {
  return async ({ doc, collection, req }: HookArgs) => {
    if (doc._status !== 'published' || doc.publisherApproval !== 'approved') return doc
    try {
      await revalidatePublic(collection.slug, doc, port)
    } catch {
      req.payload?.logger?.error(`publication_revalidation_failed collection=${collection.slug} document=${doc.id}`)
      throw new Error('Publication saved, but public cache refresh failed. Retry publication refresh before claiming it is live.')
    }
    return doc
  }
}

export const revalidatePublicAfterChange = createPublicRevalidationHook()
