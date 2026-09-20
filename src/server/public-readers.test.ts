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

  it('uses the explicit local fixture adapter only after Payload initialization fails', async () => {
    const payload = await import('./payload-public-readers')
    const fixtures = await import('./preview-public-readers')
    vi.mocked(payload.createPayloadPublicReaders).mockRejectedValueOnce(new Error('postgres unavailable'))
    const readers = await (await import('./public-readers')).getPublicReaders('ta')
    expect(fixtures.createPreviewPublicReaders).toHaveBeenCalledWith('ta')
    expect(readers).toEqual({ fixture: true })
  })

  it('uses the same named public reader port for the locale shell', async () => {
    const payload = await import('./payload-public-readers')
    vi.mocked(payload.createPayloadPublicReaders).mockResolvedValue({
      content: {
        findPage: vi.fn(),
        getGlobal: vi.fn(async ({ slug }) => slug === 'site-settings'
          ? { isMock: true, publicationTarget: 'preview', approvedForPreview: true, demoBanner: 'Preview', seoDefaults: { titleSuffix: 'Information' } }
          : { isMock: true, publicationTarget: 'preview', approvedForPreview: true, primaryItems: [{ label: 'Home', routeKey: 'home' }], footerItems: [] }),
      },
    } as never)
    const shell = await (await import('./public-readers')).getPublicSiteShell('en')
    expect(shell).toMatchObject({ locale: 'en', demoBanner: 'Preview', nav: [{ label: 'Home', routeKey: 'home' }] })
  })
})
