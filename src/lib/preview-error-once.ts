import { headers } from 'next/headers'

/**
 * Development-only seam for proving the Next error-boundary retry contract.
 * Stateless on purpose: every document (initial-load) render of a `retry-` token
 * throws, and only the client-triggered `retry()` re-fetch succeeds. Next strips its `rsc` header before
 * `headers()`, so the re-fetch is told apart by `Sec-Fetch-Dest: empty` (fetch(), not a navigation).
 * A token-consuming "throw once" is unsafe because the browser may repeat the
 * navigation (Payload sends `Critical-CH`, so desktop Chrome transparently re-requests
 * the document), which would burn the throw on a discarded response.
 */
export async function throwPreviewErrorUntilRetry(token: string | undefined) {
  if (process.env.NODE_ENV === 'production' || !token?.startsWith('retry-')) return
  if ((await headers()).get('sec-fetch-dest') === 'empty') return
  throw new Error('Preview-only retry boundary exercise')
}
