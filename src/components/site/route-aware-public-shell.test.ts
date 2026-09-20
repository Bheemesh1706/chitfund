import { describe, expect, it } from 'vitest'
import { routeKeyForPathname } from './route-aware-public-shell'

describe('route-aware public shell', () => {
  it('uses the actual nested route for active navigation and locale counterpart links', () => {
    expect(routeKeyForPathname('en', '/en/plans')).toBe('plans')
    expect(routeKeyForPathname('ta', '/ta/auctions/current')).toBe('auctions-current')
    expect(routeKeyForPathname('en', '/en/legal/privacy')).toBe('legal-privacy')
  })
})
