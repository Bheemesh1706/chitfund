import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import nextConfig from '../../next.config'

type HeaderRule = { source: string; headers: { key: string; value: string }[] }

describe('public cache policy (D-075)', async () => {
  const rules = (await nextConfig.headers!()) as HeaderRule[]
  const cacheControl = rules.filter((rule) => rule.headers.some((header) => header.key === 'Cache-Control'))

  it('replaces no-store with no-cache on the pages rendered per request, so the browser can use its back/forward cache', () => {
    const sources = cacheControl.map((rule) => rule.source)
    for (const route of ['', '/plans', '/faqs', '/contact', '/auctions', '/auctions/current', '/auctions/upcoming']) expect(sources).toContain(`/:locale(en|ta)${route}`)
    for (const rule of cacheControl) {
      const value = rule.headers.find((header) => header.key === 'Cache-Control')!.value
      expect(value).toContain('no-cache')
      expect(value).not.toContain('no-store')
      expect(value).not.toContain('public')
    }
  })

  it('leaves the cached content pages and the admin and API surfaces to the framework defaults', () => {
    const sources = cacheControl.map((rule) => rule.source).join(' ')
    for (const route of ['about', 'how-chits-work', 'why-us', 'branch', 'legal', 'admin', 'api']) expect(sources).not.toContain(route)
  })

  const source = (path: string) => readFileSync(join(process.cwd(), 'src/app/[locale]', path), 'utf8')

  it('revalidates cached pages every 300 s and never forces the whole locale tree dynamic', () => {
    const layout = source('layout.tsx')
    expect(layout).toContain('export const revalidate = 300')
    expect(layout).not.toMatch(/dynamic\s*=\s*['"]force-dynamic['"]/)
  })

  it('opts every query-free content page into on-demand ISR with an empty generateStaticParams', () => {
    for (const page of ['about', 'how-chits-work', 'why-us', 'branch', 'legal/[kind]']) {
      const text = source(`(public)/${page}/page.tsx`)
      expect(text, page).toContain('export function generateStaticParams() { return [] }')
      expect(text, page).not.toMatch(/searchParams|cookies\(|headers\(/)
    }
  })

  it('keeps pages that follow the real clock or the query string out of the cache', () => {
    for (const page of ['page.tsx', '(public)/auctions/page.tsx', '(public)/auctions/current/page.tsx', '(public)/auctions/upcoming/page.tsx', '(public)/plans/page.tsx', '(public)/faqs/page.tsx', '(public)/contact/page.tsx']) {
      const text = source(page)
      expect(text, page).not.toContain('generateStaticParams')
      expect(text, page).toMatch(/searchParams|publicClock/)
    }
  })
})
