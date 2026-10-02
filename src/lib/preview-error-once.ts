const seenPreviewErrors = new Set<string>()

/** Development-only seam for proving the Next error-boundary retry contract. */
export function throwPreviewErrorOnce(token: string | undefined) {
  if (process.env.NODE_ENV === 'production' || !token?.startsWith('retry-') || seenPreviewErrors.has(token)) return
  seenPreviewErrors.add(token)
  throw new Error('Preview-only retry boundary exercise')
}
