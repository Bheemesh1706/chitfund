import { describe, expect, it } from 'vitest'
import { affectedPublicTargets, resetRevalidationMemoryForTest, revalidatePublic } from './revalidate'

describe('public revalidation', () => {
  it('derives both locale page paths and deterministic tags', () => {
    expect(affectedPublicTargets('pages', { id: 'p', slug: 'legal-privacy' })).toEqual({ paths: ['/en/legal/privacy', '/ta/legal/privacy'], tags: ['page:legal-privacy', 'page:legal-privacy:en', 'page:legal-privacy:ta'] })
  })
  it('refreshes every cached public page when the shared shell changes (D-075)', () => {
    for (const collection of ['site-settings', 'navigation']) {
      const { paths } = affectedPublicTargets(collection, { id: 'x' })
      expect(paths).toHaveLength(32)
      expect(paths).toEqual(expect.arrayContaining(['/en', '/ta', '/en/about', '/ta/branch', '/en/legal/privacy', '/ta/how-chits-work', '/en/why-us']))
    }
  })
  it('targets the cached content pages by their exact public paths', () => {
    expect(affectedPublicTargets('pages', { id: 'a', slug: 'about' }).paths).toEqual(['/en/about', '/ta/about'])
    expect(affectedPublicTargets('branches', { id: 'b' }).paths).toEqual(expect.arrayContaining(['/en/branch', '/ta/branch']))
    expect(affectedPublicTargets('legal-documents', { id: 'l', kind: 'terms' }).paths).toEqual(['/en/legal/terms', '/ta/legal/terms'])
  })
  it('does not mark a failed invalidation complete, so retry runs it again', async () => {
    resetRevalidationMemoryForTest(); let calls = 0
    const failing = { revalidateTag: async () => { calls++; throw new Error('down') }, revalidatePath: async () => {} }
    await expect(revalidatePublic('faqs', { id: 'f', updatedAt: 'v1' }, failing)).rejects.toThrow('down')
    const working = { revalidateTag: async () => { calls++ }, revalidatePath: async () => { calls++ } }
    await revalidatePublic('faqs', { id: 'f', updatedAt: 'v1' }, working)
    // The failed global tag plus the full retry target (3 tags, 2 localized paths).
    expect(calls).toBe(6)
  })
})
