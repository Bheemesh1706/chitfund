import type { MetadataRoute } from 'next'
import { env } from '@/server/env'
import { robotsRules } from '@/server/robots-rules'

export default function robots(): MetadataRoute.Robots {
  return robotsRules(env.siteIndexingEnabled, env.siteUrl)
}
