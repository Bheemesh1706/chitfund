import { createFixtures } from '@/seed/fixtures'
import type { AuctionReader } from './public-auctions'
import type { ContentReader } from './public-content'
import type { PlanReader } from './public-plans'
import type { SupportReader } from './public-support'
import type { PublicLocale } from './route-registry'

type FixtureDocument = { collection: string; stableKey: string; data: Record<string, unknown>; relationKeys?: Record<string, { stableKey: string }> }

const referenceTime = process.env.SEED_REFERENCE_TIME ?? '2026-09-19T04:30:00.000Z'

function localized(value: unknown, locale: PublicLocale): unknown {
  if (value && typeof value === 'object' && !Array.isArray(value) && locale in value) return (value as Record<string, unknown>)[locale]
  if (Array.isArray(value)) return value.map((item) => localized(item, locale))
  return value
}

function documents(locale: PublicLocale): FixtureDocument[] {
  const fixtures = createFixtures(referenceTime) as FixtureDocument[]
  const references = new Map(fixtures.map((fixture) => [fixture.stableKey, fixture]))
  return fixtures.map((fixture) => {
    const data = Object.fromEntries(Object.entries(fixture.data).map(([key, value]) => [key, localized(value, locale)]))
    const groupKey = fixture.relationKeys?.group?.stableKey
    const group = groupKey ? references.get(groupKey) : undefined
    return {
      ...fixture,
      data: {
        ...data,
        id: fixture.stableKey,
        stableKey: fixture.stableKey,
        _status: 'published',
        status: data.auctionStatus,
        publisherApproval: 'approved',
        group: group ? { publicReference: localized(group.data.publicReference, locale) } : undefined,
      },
    }
  })
}

/**
 * Local/preview-only read adapter. It serializes the same governed fixture fields
 * used by Payload seeding, while making no database or CMS access available to a route.
 */
export function createPreviewPublicReaders(locale: PublicLocale): { content: ContentReader; plans: PlanReader; auctions: AuctionReader; support: SupportReader } {
  const records = documents(locale)
  return {
    content: {
      findPage: async ({ slug }) => records.find((item) => item.collection === 'pages' && item.data.slug === slug)?.data ?? null,
      getGlobal: async () => null,
    },
    plans: { findPlans: async () => records.filter((item) => item.collection === 'plans').map((item) => item.data) },
    auctions: {
      findAuctions: async () => records.filter((item) => item.collection === 'auctions').map((item) => item.data),
      findPublicGroupReferences: async () => records.filter((item) => item.collection === 'groups').flatMap((item) => typeof item.data.publicReference === 'string' ? [item.data.publicReference] : []),
    },
    support: {
      findBranches: async () => records.filter((item) => item.collection === 'branches').map((item) => item.data),
      findFaqs: async () => records.filter((item) => item.collection === 'faqs').map((item) => item.data),
      findLegal: async ({ kind }) => records.find((item) => item.collection === 'legal-documents' && item.data.kind === kind)?.data ?? null,
    },
  }
}
