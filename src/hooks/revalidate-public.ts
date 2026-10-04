import { nextRevalidationPort, revalidatePublic, type PublishedPublicDocument, type RevalidationPort } from '@/server/revalidate'
import { env, type AppEnvironment } from '@/server/env'
import { isPubliclyVisibleDocument } from '@/server/public-visibility'

type HookArgs = { doc: PublishedPublicDocument & Record<string, unknown>; previousDoc?: Record<string, unknown>; collection: { slug: string }; req: { context?: { skipPublicRevalidation?: boolean }; payload?: { logger?: { error(message: string): void } } } }

/** Runs after governance's beforeChange gate. A failed invalidation is visible to staff and never reported as live. */
export function createPublicRevalidationHook(port: RevalidationPort = nextRevalidationPort, appEnv: AppEnvironment = env.appEnv) {
  return async ({ doc, previousDoc, collection, req }: HookArgs) => {
    if (req.context?.skipPublicRevalidation) return doc
    // Invalidate both when a visible draft changes and when an update removes
    // visibility; the latter must clear the stale public response.
    if (!isPubliclyVisibleDocument(doc, appEnv) && !(previousDoc && isPubliclyVisibleDocument(previousDoc, appEnv))) return doc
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
