import { nextRevalidationPort, revalidatePublic, type RevalidationPort } from '@/server/revalidate'
import { isPubliclyVisibleDocument } from '@/server/public-visibility'

type HookArgs = { doc: Record<string, unknown>; global: { slug: 'site-settings' | 'navigation' }; req: { payload?: { logger?: { error(message: string): void } } } }

/** Global changes share the collection publication and fail-loud invalidation contract. */
export function createPublicGlobalRevalidationHook(port: RevalidationPort = nextRevalidationPort) {
  return async ({ doc, global, req }: HookArgs) => {
    if (!isPubliclyVisibleDocument(doc)) return doc
    try {
      await revalidatePublic(global.slug, { id: global.slug, updatedAt: typeof doc.updatedAt === 'string' ? doc.updatedAt : undefined }, port)
    } catch {
      req.payload?.logger?.error(`publication_revalidation_failed global=${global.slug}`)
      throw new Error('Publication saved, but public cache refresh failed. Retry publication refresh before claiming it is live.')
    }
    return doc
  }
}

export const revalidatePublicGlobalAfterChange = createPublicGlobalRevalidationHook()
