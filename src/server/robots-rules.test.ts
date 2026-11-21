import { describe, expect, it } from 'vitest'
import { robotsRules } from './robots-rules'

describe('robotsRules', () => {
  it('disallows everything and names no sitemap while indexing is off', () => {
    expect(robotsRules(false, 'https://chits.fund')).toEqual({ rules: { userAgent: '*', disallow: '/' } })
  })

  it('allows everything and links the absolute sitemap when indexing is on', () => {
    expect(robotsRules(true, 'https://chits.fund')).toEqual({ rules: { userAgent: '*', allow: '/' }, sitemap: 'https://chits.fund/sitemap.xml' })
  })
})
