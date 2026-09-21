import { createFixtures, createGlobalFixtures, type Fixture } from './fixtures'
import type { AppEnvironment } from '@/server/env'

export type StoredFixture = { id: string; stableKey: string }
export type SeedUpload = NonNullable<Fixture['upload']>
export type SeedAdapter = {
  findByStableKey(collection: Fixture['collection'], stableKey: string): Promise<StoredFixture | null>
  create(collection: Fixture['collection'], data: Record<string, unknown>, upload?: SeedUpload): Promise<StoredFixture>
  update(collection: Fixture['collection'], id: string, data: Record<string, unknown>, upload?: SeedUpload): Promise<StoredFixture>
  updateGlobal(slug: 'site-settings' | 'navigation', data: Record<string, unknown>): Promise<void>
}

export function assertMockSeedEnvironment(appEnv: AppEnvironment, mockSeedEnabled: boolean): void {
  if (appEnv === 'production') throw new Error('Mock seed is prohibited in production')
  if (!mockSeedEnabled) throw new Error('Mock seed is disabled')
}

export async function seedMockContent(args: { appEnv: AppEnvironment; mockSeedEnabled: boolean; referenceTime: string; getAdapter: () => Promise<SeedAdapter> }) {
  assertMockSeedEnvironment(args.appEnv, args.mockSeedEnabled)
  const adapter = await args.getAdapter()
  const identifiers = new Map<string, string>()
  let created = 0
  let updated = 0
  for (const fixture of createFixtures(args.referenceTime)) {
    const relations = Object.fromEntries(await Promise.all(Object.entries(fixture.relationKeys ?? {}).map(async ([field, reference]) => {
      const relatedId = identifiers.get(`${reference.collection}:${reference.stableKey}`)
      if (!relatedId) throw new Error(`Seed relation unavailable: ${fixture.stableKey} -> ${reference.stableKey}`)
      return [field, relatedId]
    })))
    const existing = await adapter.findByStableKey(fixture.collection, fixture.stableKey)
    const record = existing
      ? await adapter.update(fixture.collection, existing.id, { ...fixture.data, ...relations }, fixture.upload)
      : await adapter.create(fixture.collection, { ...fixture.data, ...relations }, fixture.upload)
    identifiers.set(`${fixture.collection}:${fixture.stableKey}`, record.id)
    if (existing) updated += 1
    else created += 1
  }
  for (const global of createGlobalFixtures()) await adapter.updateGlobal(global.slug, global.data)
  return { created, updated, totalFixtures: identifiers.size, stableKeys: [...identifiers.keys()].sort() }
}
