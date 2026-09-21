import { createPayloadPublicReaders } from './payload-public-readers'
import { getSiteShell, type PublicSiteShell } from './public-content'
import type { PublicLocale } from './route-registry'

export type PublicReaders = Awaited<ReturnType<typeof createPayloadPublicReaders>>

/**
 * Public routes use this named port rather than Payload directly. Mock preview
 * content is always read from its seeded Payload records; rendering must never
 * silently replace a failed CMS read with synthetic fixture data.
 */
export async function getPublicReaders(locale: PublicLocale): Promise<PublicReaders> {
  return createPayloadPublicReaders(locale)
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
