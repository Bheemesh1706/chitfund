import type { MetadataRoute } from 'next'
import { env } from '@/server/env'
import { robotsRules } from '@/server/robots-rules'

// Read at request time: the launch switch is a runtime environment variable, so robots.txt must not be frozen at build time.
export const dynamic = 'force-dynamic'

export default function robots(): MetadataRoute.Robots {
  return robotsRules(env.siteIndexingEnabled, env.siteUrl)
}
