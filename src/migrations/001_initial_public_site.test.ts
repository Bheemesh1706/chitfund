import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { Auctions } from '@/collections/auctions'
import { migrations } from './index'

describe('001 initial public site migration contract', () => {
  it('is the generated executable initial schema migration registered by Payload', async () => {
    const migration = migrations.find((item) => item.name === '001_initial_public_site')
    expect(migration).toBeDefined()
    expect(typeof migration?.up).toBe('function')
    expect(typeof migration?.down).toBe('function')
    const source = await readFile(new URL('./001_initial_public_site.ts', import.meta.url), 'utf8')
    expect(source).toContain('CREATE TABLE "users"')
    expect(source).toContain('CREATE TABLE "pages"')
    expect(source).toContain('CREATE TABLE "plans"')
    expect(source).toContain('CREATE TABLE "auctions"')
    expect(source).toContain('CREATE TABLE "payload_migrations"')
    expect(source).toContain('DROP TABLE "users"')
  })

  it('keeps auction business status distinct from Payload draft status in every generated artifact', async () => {
    const fieldNames = Auctions.fields.map((field) => 'name' in field ? field.name : undefined)
    expect(fieldNames).toContain('auctionStatus')
    expect(fieldNames).not.toContain('status')

    const [migration, snapshotSource, generatedSchema, payloadTypes] = await Promise.all([
      readFile(new URL('./001_initial_public_site.ts', import.meta.url), 'utf8'),
      readFile(new URL('./001_initial_public_site.json', import.meta.url), 'utf8'),
      readFile(new URL('../payload-generated-schema.ts', import.meta.url), 'utf8'),
      readFile(new URL('../payload-types.ts', import.meta.url), 'utf8'),
    ])
    const snapshot = JSON.parse(snapshotSource) as { tables: Record<string, { columns: Record<string, { type: string }> }> }

    expect(migration).toContain('"auction_status" "enum_auctions_auction_status"')
    expect(migration).toContain('"_status" "enum_auctions_status"')
    expect(snapshot.tables['public.auctions'].columns.auction_status.type).toBe('enum_auctions_auction_status')
    expect(snapshot.tables['public.auctions'].columns._status.type).toBe('enum_auctions_status')
    expect(generatedSchema).toContain('auctionStatus: enum_auctions_auction_status("auction_status")')
    expect(payloadTypes).toContain("auctionStatus: 'scheduled' | 'in_progress' | 'completed' | 'postponed' | 'cancelled'")
  })
})
