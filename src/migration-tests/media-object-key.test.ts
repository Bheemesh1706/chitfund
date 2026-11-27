import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { Media } from '@/collections/media'
import { migrations } from '../migrations/index'

// The S3 plugin is configured only when APP_ENV=production and adds `_objectKey` to Media.
// If the column is missing from the migrations, every production Media query fails.
describe('media _objectKey (S3 plugin column) is part of the schema in every environment', () => {
  it('is declared on the Media collection so local-generated artifacts include it', () => {
    const field = Media.fields.find((f) => 'name' in f && f.name === '_objectKey')
    expect(field).toMatchObject({ type: 'text', admin: { hidden: true, readOnly: true } })
  })

  it('has a registered migration that adds and drops both columns', async () => {
    const names = migrations.map((m) => m.name)
    const index = names.indexOf('20261121_120000_media_object_key')
    expect(index).toBeGreaterThan(names.indexOf('20261121_000000_open_group_status'))
    expect(index).toBeLessThan(names.indexOf('20261127_000000_chit_sanction_switch'))
    const source = await readFile(new URL('../migrations/20261121_120000_media_object_key.ts', import.meta.url), 'utf8')
    expect(source).toContain('ADD COLUMN IF NOT EXISTS "_objectkey"')
    expect(source).toContain('ADD COLUMN IF NOT EXISTS "version__objectkey"')
    expect(source).toContain('DROP COLUMN IF EXISTS "_objectkey"')
    expect(source).toContain('DROP COLUMN IF EXISTS "version__objectkey"')
  })

  it('appears in the generated schema and types', async () => {
    const [schema, types] = await Promise.all([
      readFile(new URL('../payload-generated-schema.ts', import.meta.url), 'utf8'),
      readFile(new URL('../payload-types.ts', import.meta.url), 'utf8'),
    ])
    expect(schema).toContain('_objectKey: varchar("_objectkey")')
    expect(schema).toContain('version__objectKey: varchar("version__objectkey")')
    expect(types).toContain('_objectKey?: string | null')
  })

  it('registers the S3 upload handler in the admin import map (generated under production config)', async () => {
    const importMap = await readFile(new URL('../app/(payload)/admin/importMap.js', import.meta.url), 'utf8')
    expect(importMap).toContain('@payloadcms/storage-s3/client#S3ClientUploadHandler')
  })
})
