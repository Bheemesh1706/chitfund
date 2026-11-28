import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

// Payload rewrites importMap.js on dev, seed and build. The S3 client handler must stay in it in every
// environment; without it production media uploads failed (D-086).
describe('admin importMap.js', () => {
  it('keeps the S3 client upload handler entry', async () => {
    const file = path.resolve(process.cwd(), 'src/app/(payload)/admin/importMap.js')
    const source = await readFile(file, 'utf8')
    expect(source).toContain('"@payloadcms/storage-s3/client#S3ClientUploadHandler"')
  })
})
