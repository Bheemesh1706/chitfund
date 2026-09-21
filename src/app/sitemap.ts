import type { MetadataRoute } from 'next'
import { PAGE_ROUTE_KEYS, LOCALES } from '@/server/route-registry'
import { routePaths } from '@/components/site/site-routes'

/** The preview is deliberately noindex; this inventory is retained for production-origin review. */
export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) => PAGE_ROUTE_KEYS.map((routeKey) => ({
    url: `/${locale}${routePaths[routeKey]}`,
    lastModified: new Date('2026-09-20T00:00:00.000Z'),
  })))
}
