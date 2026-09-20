import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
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
})
