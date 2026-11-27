import { getPayloadClient } from '@/lib/payload'
import type { AuctionReader } from './public-auctions'
import type { ContentReader } from './public-content'
import type { OpenGroupReader, PlanReader } from './public-plans'
import type { SupportReader } from './public-support'
import type { PublicLocale } from './route-registry'
import { env } from './env'
import { applySanctionGate, isSanctionGranted } from './sanction-gate'

type PublicReaders = { content: ContentReader; plans: PlanReader & OpenGroupReader; auctions: AuctionReader; support: SupportReader }
type Document = Record<string, unknown>

const approvedProduction = { and: [{ _status: { equals: 'published' } }, { publisherApproval: { equals: 'approved' } }, { publicationTarget: { equals: 'production' } }, { isMock: { not_equals: true } }] }
const approvedPreview = { and: [{ publicationTarget: { equals: 'preview' } }, { isMock: { equals: true } }, { approvedForPreview: { equals: true } }] }

/**
 * The only Payload Local API adapter used by public routes. Public serializers
 * still decide which fields are emitted; routes receive only the narrow ports.
 */
export async function createPayloadPublicReaders(locale: PublicLocale): Promise<PublicReaders> {
  const payload = await getPayloadClient()
  const visibility = env.appEnv === 'production' ? approvedProduction : { or: [approvedProduction, approvedPreview] }
  const find = async (collection: 'pages' | 'plans' | 'auctions' | 'groups' | 'branches' | 'faqs' | 'legal-documents', extra?: Record<string, unknown>, depth = 0) => {
    const where = (extra ? { and: [visibility, extra] } : visibility) as never
    const result = await payload.find({ collection, locale, depth, limit: 200, overrideAccess: true, where, ...(env.appEnv === 'production' ? {} : { draft: true }) })
    return result.docs as unknown as Document[]
  }

  const readers: PublicReaders = {
    content: {
      async findPage({ slug }) { return (await find('pages', { slug: { equals: slug } }))[0] ?? null },
      async getGlobal({ slug, locale: requestedLocale }) { return await payload.findGlobal({ slug, locale: requestedLocale, depth: 0, overrideAccess: true, ...(env.appEnv === 'production' ? {} : { draft: true }) }) as unknown as Document },
    },
    plans: { async findPlans() { return find('plans') }, async findOpenGroups() { return find('groups', { enrollmentStatus: { exists: true } }) } },
    auctions: {
      async findAuctions() { return (await find('auctions', undefined, 1)).map((auction) => ({ ...auction, status: auction.auctionStatus })) },
      async findPublicGroupReferences() {
        return (await find('groups')).flatMap((group) => typeof group.publicReference === 'string' ? [group.publicReference] : [])
      },
    },
    support: {
      async findBranches() { return find('branches') },
      async findFaqs() { return find('faqs') },
      async findLegal({ kind }) { return (await find('legal-documents', { kind: { equals: kind } }))[0] ?? null },
    },
  }
  // Chit-sanction switch (D-081): while off, no public reader returns an invitation to join a group.
  const settings = await readers.content.getGlobal({ slug: 'site-settings', locale })
  return applySanctionGate(readers, isSanctionGranted(settings, env.appEnv), locale)
}
