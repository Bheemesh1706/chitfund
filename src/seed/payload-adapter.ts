import type { Fixture } from './fixtures'
import type { SeedAdapter, SeedUpload, StoredFixture } from './seed'

type PayloadSeedClient = {
  find(args: Record<string, unknown>): Promise<{ docs: unknown[] }>
  create(args: Record<string, unknown>): Promise<unknown>
  update(args: Record<string, unknown>): Promise<unknown>
  delete(args: Record<string, unknown>): Promise<{ docs: unknown[] }>
  updateGlobal(args: Record<string, unknown>): Promise<unknown>
}

const stored = (row: unknown): StoredFixture => {
  const value = row as { id: string; stableKey: string }
  return { id: value.id, stableKey: value.stableKey }
}

/** Converts a fixture upload into Payload's supported Local API `file` shape. */
const file = (upload?: SeedUpload) => upload && ({ data: upload.data, mimetype: upload.mimetype, name: upload.name, size: upload.size })
const seedContext = { skipPublicRevalidation: true } as const
type SeedLocale = 'en' | 'ta'

function dataForLocale(data: Record<string, unknown>, locale: SeedLocale): Record<string, unknown> {
  return Object.fromEntries(Object.entries(data).map(([key, value]) => {
    const localized = value && typeof value === 'object' && !Array.isArray(value)
      && Object.hasOwn(value, 'en') && Object.hasOwn(value, 'ta')
    return [key, localized ? (value as Record<SeedLocale, unknown>)[locale] : value]
  }))
}

/** The only adapter that lets mock seed data call Payload's Local API. */
export function createPayloadSeedAdapter(payload: PayloadSeedClient): SeedAdapter {
  return {
    async findByStableKey(collection, stableKey) {
      const found = await payload.find({ collection, draft: true, locale: 'en', where: { stableKey: { equals: stableKey } }, limit: 1, overrideAccess: true })
      const row = found.docs[0]
      return row ? stored(row) : null
    },
    async create(collection: Fixture['collection'], data, upload) {
      const created = await payload.create({ collection, context: seedContext, data: dataForLocale(data, 'en'), draft: true, file: file(upload), locale: 'en', overrideAccess: true })
      const record = stored(created)
      await payload.update({ collection, context: seedContext, data: dataForLocale(data, 'ta'), draft: true, id: record.id, locale: 'ta', overrideAccess: true })
      return record
    },
    async update(collection: Fixture['collection'], id, data, upload) {
      const updated = await payload.update({ collection, context: seedContext, data: dataForLocale(data, 'en'), draft: true, file: file(upload), id, locale: 'en', overrideAccess: true })
      await payload.update({ collection, context: seedContext, data: dataForLocale(data, 'ta'), draft: true, id, locale: 'ta', overrideAccess: true })
      return stored(updated)
    },
    async removeByStableKeys(collection, stableKeys) {
      const removed = await payload.delete({ collection, context: seedContext, where: { stableKey: { in: [...stableKeys] } }, overrideAccess: true })
      return removed.docs.length
    },
    async updateGlobal(slug, data) {
      await payload.updateGlobal({ slug, context: seedContext, data: dataForLocale(data, 'en'), draft: true, locale: 'en', overrideAccess: true })
      await payload.updateGlobal({ slug, context: seedContext, data: dataForLocale(data, 'ta'), draft: true, locale: 'ta', overrideAccess: true })
    },
  }
}
