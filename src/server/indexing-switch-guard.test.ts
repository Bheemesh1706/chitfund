import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? sources(path) : /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : []
  })
}

describe('indexing switch guard (D-069)', () => {
  it('lets no source emit a robots noindex without consulting SITE_INDEXING_ENABLED', () => {
    const offenders = sources(join(process.cwd(), 'src')).filter((file) => {
      const text = readFileSync(file, 'utf8')
      return /robots\s*:\s*\{\s*index\s*:\s*false/.test(text) && !text.includes('siteIndexingEnabled') && !text.includes('indexing')
    })
    expect(offenders).toEqual([])
  })
})
