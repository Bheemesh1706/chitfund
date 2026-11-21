import type { MetadataRoute } from 'next'
import { env } from '@/server/env'
import { getPublicReaders } from '@/server/public-readers'
import { buildSitemapEntries } from '@/server/sitemap-entries'

// Built from the CMS on each request (like the pages), never frozen at build time.
export const dynamic = 'force-dynamic'

/** Used for a page with no CMS record date. This is the time the server process started, i.e. the deploy. */
const STARTED_AT = new Date()

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return buildSitemapEntries({ siteUrl: env.siteUrl, appEnv: env.appEnv, fallbackDate: STARTED_AT, getReaders: getPublicReaders })
}
