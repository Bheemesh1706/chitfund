import type { MetadataRoute } from 'next'

/**
 * Indexing off (the default): disallow everything and advertise no sitemap.
 * Indexing on (`SITE_INDEXING_ENABLED=true`): allow everything and link the sitemap.
 */
export function robotsRules(indexing: boolean, siteUrl: string): MetadataRoute.Robots {
  if (!indexing) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` }
}
