import type { Fixture } from './fixtures'
import type { SeedAdapter, SeedUpload, StoredFixture } from './seed'

type PayloadSeedClient = {
  find(args: Record<string, unknown>): Promise<{ docs: unknown[] }>
  create(args: Record<string, unknown>): Promise<unknown>
  update(args: Record<string, unknown>): Promise<unknown>
  updateGlobal(args: Record<string, unknown>): Promise<unknown>
}

const stored = (row: unknown): StoredFixture => {
  const value = row as { id: string; stableKey: string }
  return { id: value.id, stableKey: value.stableKey }
}

/** Converts a fixture upload into Payload's supported Local API `file` shape. */
const file = (upload?: SeedUpload) => upload && ({ data: upload.data, mimetype: upload.mimetype, name: upload.name, size: upload.size })

/** The only adapter that lets mock seed data call Payload's Local API. */
export function createPayloadSeedAdapter(payload: PayloadSeedClient): SeedAdapter {
  return {
    async findByStableKey(collection, stableKey) {
      const found = await payload.find({ collection, where: { stableKey: { equals: stableKey } }, limit: 1, overrideAccess: true })
      const row = found.docs[0]
      return row ? stored(row) : null
    },
    async create(collection: Fixture['collection'], data, upload) {
      return stored(await payload.create({ collection, data, file: file(upload), overrideAccess: true }))
    },
    async update(collection: Fixture['collection'], id, data, upload) {
      return stored(await payload.update({ collection, id, data, file: file(upload), overrideAccess: true }))
    },
    async updateGlobal(slug, data) { await payload.updateGlobal({ slug, data, overrideAccess: true }) },
  }
}
