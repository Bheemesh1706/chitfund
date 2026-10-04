import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { Auctions } from '@/collections/auctions'
import { Media } from '@/collections/media'
import { migrations } from '../migrations/index'

describe('001 initial public site migration contract', () => {
  it('is the generated executable initial schema migration registered by Payload', async () => {
    const migration = migrations.find((item) => item.name === '001_initial_public_site')
    expect(migration).toBeDefined()
    expect(typeof migration?.up).toBe('function')
    expect(typeof migration?.down).toBe('function')
    const source = await readFile(new URL('../migrations/001_initial_public_site.ts', import.meta.url), 'utf8')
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
      readFile(new URL('../migrations/001_initial_public_site.ts', import.meta.url), 'utf8'),
      readFile(new URL('../migrations/001_initial_public_site.json', import.meta.url), 'utf8'),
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

  it('registers the generated global/media governance reconciliation migration', async () => {
    const migration = migrations.find((item) => item.name === '20260921_150428_reconcile_global_media_governance')
    expect(migration).toBeDefined()
    const [source, snapshotSource, generatedSchema, payloadTypes] = await Promise.all([
      readFile(new URL('../migrations/20260921_150428_reconcile_global_media_governance.ts', import.meta.url), 'utf8'),
      readFile(new URL('../migrations/20260921_150428_reconcile_global_media_governance.json', import.meta.url), 'utf8'),
      readFile(new URL('../payload-generated-schema.ts', import.meta.url), 'utf8'),
      readFile(new URL('../payload-types.ts', import.meta.url), 'utf8'),
    ])
    const snapshot = JSON.parse(snapshotSource) as { tables: Record<string, { columns: Record<string, { type: string }> }> }
    expect(source).toContain('CREATE TABLE "_media_v"')
    expect(source).toContain('ALTER TABLE "site_settings" ADD COLUMN "publication_target"')
    expect(source).toContain('ALTER TABLE "navigation" ADD COLUMN "publisher_approval"')
    expect(snapshot.tables['public.site_settings'].columns.publication_target.type).toBe('enum_site_settings_publication_target')
    expect(snapshot.tables['public.navigation'].columns.publisher_approval.type).toBe('enum_navigation_publisher_approval')
    expect(generatedSchema).toContain('export const _media_v = pgTable(')
    expect(generatedSchema).toContain('enum_site_settings_publication_target("publication_target")')
    expect(generatedSchema).toContain('enum_navigation_publisher_approval("publisher_approval")')
    expect(payloadTypes).toContain("publicationTarget: 'preview' | 'production'")
    expect(Media.versions).toEqual(expect.objectContaining({ drafts: true }))
  })

  it('registers the executable preview enquiry encryption migration', async () => {
    const migration = migrations.find((item) => item.name === '20260922_000000_encrypt_preview_enquiry_sink')
    expect(migration).toBeDefined()
    const source = await readFile(new URL('../migrations/20260922_000000_encrypt_preview_enquiry_sink.ts', import.meta.url), 'utf8')
    expect(source).toContain('"encrypted_payload"')
    expect(source).toContain('DROP COLUMN "contact_number"')
  })
})
