import type { AppEnvironment } from './env'
import { isPubliclyVisibleDocument } from './public-visibility'

type PayloadPlanClient = { find(args: Record<string, unknown>): Promise<{ docs: unknown[] }> }

const productionVisibility = { and: [{ _status: { equals: 'published' } }, { publisherApproval: { equals: 'approved' } }, { publicationTarget: { equals: 'production' } }, { isMock: { not_equals: true } }] }
const previewVisibility = { and: [{ isMock: { equals: true } }, { publicationTarget: { equals: 'preview' } }, { approvedForPreview: { equals: true } }] }

/**
 * Accepts a plan key only if the actual Payload record is visible in this
 * environment. This boundary intentionally mirrors public serializers.
 */
export function createPayloadPlanLookup(payload: PayloadPlanClient, appEnv: AppEnvironment) {
  return {
    async findPublishedSamplePlan(stableKey: string): Promise<{ stableKey: string } | undefined> {
      const visibility = appEnv === 'production' ? productionVisibility : { or: [productionVisibility, previewVisibility] }
      const result = await payload.find({
        collection: 'plans',
        where: { and: [{ stableKey: { equals: stableKey } }, { sampleStatus: { equals: 'sample' } }, visibility] },
        limit: 1,
        overrideAccess: true,
        ...(appEnv === 'production' ? {} : { draft: true }),
      })
      const document = result.docs[0] as Record<string, unknown> | undefined
      return document && document.stableKey === stableKey && document.sampleStatus === 'sample' && isPubliclyVisibleDocument(document, appEnv)
        ? { stableKey }
        : undefined
    },
  }
}
