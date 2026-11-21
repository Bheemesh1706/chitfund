import { describe, expect, it } from 'vitest'
import { publicPageMetadata } from '@/lib/public-metadata'
import { routePaths } from '@/components/site/site-routes'
import { LOCALES, PAGE_ROUTE_KEYS } from './route-registry'

describe('public route contract', () => {
  it('maps every one of the 16 route keys in both locales without missing sitemap paths', () => {
    expect(Object.keys(routePaths).sort()).toEqual([...PAGE_ROUTE_KEYS].sort())
    const paths = LOCALES.flatMap((locale) => PAGE_ROUTE_KEYS.map((routeKey) => `/${locale}${routePaths[routeKey]}`))
    expect(paths).toHaveLength(32)
    expect(new Set(paths).size).toBe(32)
  })

  it('gives every locale route preview-safe canonical and language metadata', () => {
    for (const locale of LOCALES) {
      for (const routeKey of PAGE_ROUTE_KEYS) {
        const path = `/${locale}${routePaths[routeKey]}`
        const metadata = publicPageMetadata(locale, routeKey)
        expect(metadata.title).toBeTruthy()
        expect(metadata.description).not.toContain('[[PLACEHOLDER:')
        expect(metadata.robots).toMatchObject({ index: false, follow: false })
        expect(metadata.alternates).toMatchObject({
          canonical: path,
          languages: {
            en: `/en${routePaths[routeKey]}`,
            ta: `/ta${routePaths[routeKey]}`,
          },
        })
      }
    }
  })

  it('drops the noindex meta only when indexing is switched on', () => {
    for (const locale of LOCALES) for (const routeKey of PAGE_ROUTE_KEYS) {
      expect(publicPageMetadata(locale, routeKey, true).robots).toBeUndefined()
      expect(publicPageMetadata(locale, routeKey, false).robots).toMatchObject({ index: false, follow: false })
    }
  })
})
