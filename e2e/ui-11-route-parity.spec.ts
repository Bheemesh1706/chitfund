import { expect, test } from '@playwright/test'

const routes = ['', '/about', '/how-chits-work', '/plans', '/why-us', '/auctions', '/auctions/current', '/auctions/upcoming', '/branch', '/faqs', '/contact', '/legal/privacy', '/legal/terms', '/legal/grievance', '/legal/accessibility', '/legal/regulatory-disclosures']

test('E2E-UI-11 exposes the complete 32 route and locale preview matrix with distinct metadata', async ({ page }) => {
  test.slow()
  const titles = new Set<string>()
  for (const locale of ['en', 'ta'] as const) {
    for (const route of routes) {
      await page.goto(`/${locale}${route}`)
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(page.locator('main')).toHaveCount(1)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/i)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/${locale}${route || '/?$'}`))
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', new RegExp(`/en${route || '/?$'}`))
      await expect(page.locator('link[rel="alternate"][hreflang="ta"]')).toHaveAttribute('href', new RegExp(`/ta${route || '/?$'}`))
      const title = await page.title()
      expect(title).not.toEqual('')
      expect(title).not.toContain('[[PLACEHOLDER:')
      titles.add(title)
    }
  }
  expect(titles.size).toBe(routes.length * 2)
})

test('E2E-UI-11 has useful unknown-locale and unknown-path recovery', async ({ page }) => {
  await page.goto('/en/not-a-public-route')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await expect(page.getByText('This page does not exist')).toBeVisible()
  await expect(page.getByText('Check the address or go to the home page.')).toBeVisible()
  await expect(page.locator('body')).not.toContainText('temporarily unavailable')
  await page.goto('/ta/not-a-public-route')
  await expect(page.getByRole('heading', { name: 'பக்கம் கிடைக்கவில்லை' })).toBeVisible()
  await page.goto('/not-a-locale')
  await expect(page.getByText('Not Found')).toBeVisible()
})

test('E2E-UI-11 returns a real 404 for an unknown legal kind and a Tamil page-not-found message under /ta', async ({ page, request }) => {
  for (const path of ['/en/legal/not-a-document', '/ta/legal/not-a-document']) expect((await request.get(path)).status(), path).toBe(404)
  await page.goto('/ta/legal/not-a-document')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
  await expect(page.getByRole('heading', { name: 'பக்கம் கிடைக்கவில்லை' })).toBeVisible()
  await expect(page.getByText('நீங்கள் தேடிய பக்கம் இல்லை')).toBeVisible()
  await expect(page.locator('body')).not.toContainText('தற்காலிகமாக')
  await expect(page.locator('body')).not.toContainText('unavailable')
})

test('E2E-UI-11 keeps indexing off by default: robots.txt disallows everything and the sitemap omits unavailable pages', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toMatch(/Disallow: \//)
  expect(robots).not.toMatch(/Sitemap:/i)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).not.toContain('2026-09-20')
  expect(sitemap).not.toContain('/legal/')
})

test('E2E-UI-11 gives every route in both locales exactly one level-one heading, including state-only pages', async ({ page }) => {
  test.slow()
  for (const locale of ['en', 'ta'] as const) {
    for (const route of routes) {
      await page.goto(`/${locale}${route}`)
      await expect(page.locator('main h1'), `/${locale}${route}`).toHaveCount(1)
    }
  }
})
