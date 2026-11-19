const ALLOWED_HOSTS = new Set(['maps.app.goo.gl', 'maps.google.com', 'www.google.com', 'google.com'])

/**
 * A public directions link must be https and point at a Google Maps host.
 * `google.com` hosts are accepted only under the `/maps` path.
 */
export function isAllowedDirectionsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false
  let url: URL
  try { url = new URL(value.trim()) } catch { return false }
  if (url.protocol !== 'https:' || url.username || url.password || !ALLOWED_HOSTS.has(url.hostname)) return false
  if (url.hostname === 'maps.app.goo.gl') return url.pathname.length > 1
  return url.pathname === '/maps' || url.pathname.startsWith('/maps/')
}
