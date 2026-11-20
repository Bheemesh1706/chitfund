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
  await expect(page.getByText('Information is temporarily unavailable')).toBeVisible()
  await page.goto('/ta/not-a-public-route')
  await expect(page.getByRole('heading', { name: 'பக்கம் கிடைக்கவில்லை' })).toBeVisible()
  await page.goto('/not-a-locale')
  await expect(page.getByText('Not Found')).toBeVisible()
})
