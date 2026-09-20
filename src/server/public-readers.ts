import { env } from './env'
import { createPayloadPublicReaders } from './payload-public-readers'
import { createPreviewPublicReaders } from './preview-public-readers'
import { getSiteShell, type PublicSiteShell } from './public-content'
import type { PublicLocale } from './route-registry'

export type PublicReaders = Awaited<ReturnType<typeof createPayloadPublicReaders>>

/**
 * Public routes use this named port rather than Payload directly. CMS is always
 * attempted first; fixtures are an explicitly configured local/preview escape
 * hatch for workspaces without PostgreSQL and are forbidden in production.
 */
export async function getPublicReaders(locale: PublicLocale): Promise<PublicReaders> {
  try {
    return await createPayloadPublicReaders(locale)
  } catch (error) {
    if (!env.fixturePublicFallbackEnabled || env.appEnv === 'production') throw error
    return createPreviewPublicReaders(locale)
  }
}

/**
 * The locale layout uses this companion port too. It deliberately shares the
 * same CMS-first/fallback policy as page routes rather than constructing a
 * Payload client of its own.
 */
export async function getPublicSiteShell(locale: PublicLocale): Promise<PublicSiteShell> {
  const readers = await getPublicReaders(locale)
  return getSiteShell(readers.content, locale)
}
