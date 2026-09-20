import { describe, expect, it, vi } from 'vitest'

vi.mock('./payload-public-readers', () => ({ createPayloadPublicReaders: vi.fn() }))
vi.mock('./preview-public-readers', () => ({ createPreviewPublicReaders: vi.fn(() => ({ fixture: true })) }))

describe('public reader port', () => {
  it('prefers the Payload adapter when it is available', async () => {
    const payload = await import('./payload-public-readers')
    vi.mocked(payload.createPayloadPublicReaders).mockResolvedValue({ cms: true } as never)
    const readers = await (await import('./public-readers')).getPublicReaders('en')
    expect(readers).toEqual({ cms: true })
  })
})
