import { describe, expect, it } from 'vitest'
import { createPublicGlobalRevalidationHook } from './revalidate-global'
import { resetRevalidationMemoryForTest } from '@/server/revalidate'

// The shared shell is on every cached public page, so a shell change refreshes all 32 paths, not only the two home pages (D-075).
const expectEveryPublicPath = (paths: string[]) => { expect(paths).toHaveLength(32); expect(paths).toEqual(expect.arrayContaining(['/en', '/ta', '/en/about', '/ta/branch', '/en/legal/privacy', '/ta/why-us'])) }

describe('global public revalidation', () => {
  it('revalidates approved preview globals and refuses unapproved drafts', async () => {
    resetRevalidationMemoryForTest()
    const paths: string[] = []; const tags: string[] = []
    const hook = createPublicGlobalRevalidationHook({ revalidatePath: (path) => { paths.push(path) }, revalidateTag: (tag) => { tags.push(tag) } }, 'preview')
    const req = { payload: { logger: { error() {} } } }
    await hook({ doc: { isMock: true, publicationTarget: 'preview', approvedForPreview: true }, global: { slug: 'site-settings' }, req })
    expectEveryPublicPath(paths)
    expect(tags).toContain('site-shell')
    paths.length = 0; tags.length = 0
    await hook({ doc: { isMock: true, publicationTarget: 'preview', approvedForPreview: false }, global: { slug: 'navigation' }, req })
    expect(paths).toEqual([])
    expect(tags).toEqual([])
  })

  it('invalidates a previously visible global when it is withdrawn', async () => {
    resetRevalidationMemoryForTest()
    const paths: string[] = []; const tags: string[] = []
    const hook = createPublicGlobalRevalidationHook({ revalidatePath: (path) => { paths.push(path) }, revalidateTag: (tag) => { tags.push(tag) } }, 'preview')
    const previousDoc = { isMock: true, publicationTarget: 'preview', approvedForPreview: true, updatedAt: '2026-09-20T00:00:00.000Z' }
    await hook({ doc: { ...previousDoc, approvedForPreview: false, updatedAt: '2026-09-20T00:01:00.000Z' }, previousDoc, global: { slug: 'navigation' }, req: { payload: { logger: { error() {} } } } })
    expectEveryPublicPath(paths)
    expect(tags).toContain('site-shell')
  })

  it('skips Next cache invalidation for controlled seed writes', async () => {
    const calls: string[] = []
    const hook = createPublicGlobalRevalidationHook({ revalidatePath: (path) => { calls.push(path) }, revalidateTag: (tag) => { calls.push(tag) } }, 'preview')
    await hook({ doc: { isMock: true, publicationTarget: 'preview', approvedForPreview: true }, global: { slug: 'site-settings' }, req: { context: { skipPublicRevalidation: true } } })
    expect(calls).toEqual([])
  })
})
