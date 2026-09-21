import { describe, expect, it, vi } from 'vitest'
import { createPayloadPlanLookup } from './payload-plan-lookup'

const previewDraft = { stableKey: 'preview-plan', sampleStatus: 'sample', isMock: true, publicationTarget: 'preview', approvedForPreview: true, _status: 'draft' }
const production = { stableKey: 'production-plan', sampleStatus: 'sample', isMock: false, publicationTarget: 'production', publisherApproval: 'approved', _status: 'published' }

describe('Payload plan lookup boundary', () => {
  it('accepts exactly an approved mock draft in preview and asks Payload for drafts', async () => {
    const find = vi.fn<(args: Record<string, unknown>) => Promise<{ docs: unknown[] }>>(async () => ({ docs: [previewDraft] }))
    await expect(createPayloadPlanLookup({ find }, 'preview').findPublishedSamplePlan('preview-plan')).resolves.toEqual({ stableKey: 'preview-plan' })
    expect(find.mock.calls[0][0]).toMatchObject({ collection: 'plans', draft: true })
  })
  it('accepts only published approved production plans in production', async () => {
    const accepted = createPayloadPlanLookup({ find: async () => ({ docs: [production] }) }, 'production')
    const rejected = createPayloadPlanLookup({ find: async () => ({ docs: [previewDraft] }) }, 'production')
    await expect(accepted.findPublishedSamplePlan('production-plan')).resolves.toEqual({ stableKey: 'production-plan' })
    await expect(rejected.findPublishedSamplePlan('preview-plan')).resolves.toBeUndefined()
  })
  it('rejects mismatched, unapproved, or non-sample records returned by a reader', async () => {
    for (const doc of [{ ...previewDraft, approvedForPreview: false }, { ...previewDraft, stableKey: 'other' }, { ...previewDraft, sampleStatus: 'pending' }]) {
      await expect(createPayloadPlanLookup({ find: async () => ({ docs: [doc] }) }, 'local').findPublishedSamplePlan('preview-plan')).resolves.toBeUndefined()
    }
  })
})
