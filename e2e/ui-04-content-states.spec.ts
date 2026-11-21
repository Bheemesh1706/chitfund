import { expect, test } from '@playwright/test'

test('E2E-UI-04 reaches a Tamil approval-pending state without English regulated fallback or raw placeholders', async ({ page }) => {
  // The mock legal document deliberately has no Tamil approval. This is the
  // reachable governed state rather than an invented home-page fallback.
  await page.goto('/ta/legal/privacy')
  await expect(page.locator('[data-qa="screen-legal-privacy-frame"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-legal-privacy-frame"]')).toHaveAttribute('data-state', 'approval-pending')
  await expect(page.locator('body')).toContainText('இந்தப் பக்கம் இன்னும் தமிழில் கிடைக்கவில்லை')
  await expect(page.locator('body')).not.toContainText('[[PLACEHOLDER:')
  await expect(page.locator('body')).not.toContainText('[[CA to confirm')
  await expect(page.locator('body')).not.toContainText('Privacy notice')
})

test('E2E-UI-04 pins empty and unavailable recovery state regions without replacing the locale shell', async ({ page }) => {
  await page.goto('/en/plans?goal=monthly-savings&comfort=flexible')
  await expect(page.locator('[data-qa="screen-plans-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-plans-state"]')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.goto('/ta/not-a-public-route')
  await expect(page.locator('[data-qa="screen-not-found-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-not-found-state"]')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
})
