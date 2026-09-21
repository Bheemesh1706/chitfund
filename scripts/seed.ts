import { createPayloadSeedAdapter } from '../src/seed/payload-adapter'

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
    getAdapter: async () => {
      const payload = await getPayload({ config })
      return createPayloadSeedAdapter(payload as never)
    },
  })
  console.info(JSON.stringify({ event: 'seed_completed', ...result }))
}

main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : 'seed failed'); process.exitCode = 1 })
