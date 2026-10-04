import { describe, expect, it } from 'vitest'
import { createPublicRevalidationHook } from './revalidate-public'
import { resetRevalidationMemoryForTest } from '@/server/revalidate'

describe('collection public revalidation', () => {
  it('revalidates approved preview drafts and a change which removes visibility', async () => {
    resetRevalidationMemoryForTest()
    const paths: string[] = []; const tags: string[] = []
    const hook = createPublicRevalidationHook({ revalidatePath: (path) => { paths.push(path) }, revalidateTag: (tag) => { tags.push(tag) } })
    const req = { payload: { logger: { error() {} } } }
    const draft = { id: 'plan-1', updatedAt: '2026-09-20T00:00:00.000Z', isMock: true, publicationTarget: 'preview', approvedForPreview: true, _status: 'draft' }
    await hook({ doc: draft, collection: { slug: 'plans' }, req })
    expect(tags).toContain('plans')
    paths.length = 0; tags.length = 0
    await hook({ doc: { ...draft, updatedAt: '2026-09-20T00:01:00.000Z', approvedForPreview: false }, previousDoc: draft, collection: { slug: 'plans' }, req })
    expect(tags).toContain('plans')
  })

  it('skips Next cache invalidation for controlled seed writes', async () => {
    const calls: string[] = []
    const hook = createPublicRevalidationHook({ revalidatePath: (path) => { calls.push(path) }, revalidateTag: (tag) => { calls.push(tag) } })
    const doc = { id: 'seed-plan', isMock: true, publicationTarget: 'preview', approvedForPreview: true, _status: 'draft' }
    await hook({ doc, collection: { slug: 'plans' }, req: { context: { skipPublicRevalidation: true } } })
    expect(calls).toEqual([])
  })
})
