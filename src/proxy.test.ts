import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'
import { proxy } from './proxy'

const rewritten = (path: string) => proxy(new NextRequest(`https://chits.fund${path}`)).headers.get('x-middleware-rewrite')

describe('proxy', () => {
  it('rewrites an unsupported locale and an unknown legal kind to the global 404', () => {
    for (const path of ['/xx', '/xx/about', '/en/legal/foo', '/ta/legal/foo', '/en/legal/privacy.html', '/en/legal/PRIVACY']) expect(rewritten(path), path).toContain('/__unsupported-locale__')
  })

  it('passes every real route and each of the five legal kinds through', () => {
    for (const path of ['/', '/en', '/ta/about', '/en/legal/privacy', '/ta/legal/terms', '/en/legal/grievance', '/en/legal/accessibility', '/en/legal/regulatory-disclosures', '/en/auctions/current']) expect(rewritten(path), path).toBeNull()
  })
})
