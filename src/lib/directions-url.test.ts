import { describe, expect, it } from 'vitest'
import { isAllowedDirectionsUrl } from './directions-url'

describe('isAllowedDirectionsUrl', () => {
  it('accepts https Google Maps short and full links', () => {
    expect(isAllowedDirectionsUrl('https://maps.app.goo.gl/WvPpFNKZD6A5xLAB7')).toBe(true)
    expect(isAllowedDirectionsUrl('https://www.google.com/maps/place/Thiruverkadu')).toBe(true)
    expect(isAllowedDirectionsUrl('https://google.com/maps?q=test')).toBe(true)
  })
  it('rejects other schemes, hosts, paths and credentials', () => {
    for (const value of ['http://maps.app.goo.gl/x', 'https://example.com/maps/x', 'https://www.google.com/search?q=maps', 'https://maps.app.goo.gl/', 'https://user:pw@maps.app.goo.gl/x', 'javascript:alert(1)', 'not a url', '', undefined, 5]) {
      expect(isAllowedDirectionsUrl(value)).toBe(false)
    }
  })
})
