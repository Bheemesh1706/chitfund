import type { ContentPolicyCandidate, ContentPolicyTarget } from '../src/server/content-policy'

const collections = ['pages', 'plans', 'groups', 'auctions', 'branches', 'faqs', 'legal-documents', 'media'] as const

async function main() {
  const [{ default: config }, { getPayload }, { env }, { assertContentPolicy }] = await Promise.all([
    import(`${process.cwd()}/src/payload.config.ts`), import('payload'), import(`${process.cwd()}/src/server/env.ts`), import(`${process.cwd()}/src/server/content-policy.ts`),
  ])
  const target: ContentPolicyTarget = env.appEnv === 'production' ? 'production' : 'preview'
  const payload = await getPayload({ config })
  try {
    const docs = await Promise.all(collections.map(async (collection) => {
      const result = await payload.find({ collection, draft: true, limit: 1_000, pagination: false, overrideAccess: true })
      return result.docs.map((doc) => ({ collection, stableKey: typeof doc.stableKey === 'string' ? doc.stableKey : `${collection}:${doc.id}`, data: doc as Record<string, unknown> }))
    }))
    const all = docs.flat()
    const media = all.filter((candidate) => candidate.collection === 'media')
    const candidates: ContentPolicyCandidate[] = all.filter((candidate) => candidate.collection !== 'media')
    candidates.push(...media)
    assertContentPolicy(candidates, target, new Date(env.seedReferenceTime))
    console.info(JSON.stringify({ event: 'content_check_passed', target, records: candidates.length, media: media.length }))
  } finally {
    await payload.destroy()
  }
}

try {
  await main()
  process.exit(0)
} catch (error) {
  console.error(error instanceof Error ? error.message : 'content check failed')
  process.exit(1)
}
