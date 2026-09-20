import type { SeedAdapter } from '../src/seed/seed'

const requestedEnvironment = process.env.APP_ENV ?? 'local'
if (requestedEnvironment !== 'local' && requestedEnvironment !== 'preview' && requestedEnvironment !== 'production') {
  throw new Error('APP_ENV must be local, preview, or production')
}
// This runs before importing Payload configuration, which is the pre-DB production boundary.
if (requestedEnvironment === 'production') throw new Error('Mock seed is prohibited in production')
if (process.env.MOCK_SEED_ENABLED === 'false') throw new Error('Mock seed is disabled')

async function main() {
  const [{ default: config }, { getPayload }, { env }, { seedMockContent }] = await Promise.all([
    import(`${process.cwd()}/src/payload.config.ts`), import('payload'), import(`${process.cwd()}/src/server/env.ts`), import(`${process.cwd()}/src/seed/seed.ts`),
  ])
  const result = await seedMockContent({
    appEnv: env.appEnv,
    mockSeedEnabled: env.mockSeedEnabled,
    referenceTime: env.seedReferenceTime,
    getAdapter: async (): Promise<SeedAdapter> => {
      const payload = await getPayload({ config })
      return {
        async findByStableKey(collection, stableKey) {
          const found = await payload.find({ collection, where: { stableKey: { equals: stableKey } }, limit: 1, overrideAccess: true })
          const row = found.docs[0] as { id: string; stableKey: string } | undefined
          return row ? { id: row.id, stableKey: row.stableKey } : null
        },
        async create(collection, data) {
          const row = await payload.create({ collection, data: data as never, overrideAccess: true }) as { id: string; stableKey: string }
          return { id: row.id, stableKey: row.stableKey }
        },
        async update(collection, id, data) {
          const row = await payload.update({ collection, id, data: data as never, overrideAccess: true }) as { id: string; stableKey: string }
          return { id: row.id, stableKey: row.stableKey }
        },
        async updateGlobal(slug, data) { await payload.updateGlobal({ slug, data: data as never, overrideAccess: true }) },
      }
    },
  })
  console.info(JSON.stringify({ event: 'seed_completed', ...result }))
}

main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : 'seed failed'); process.exitCode = 1 })
