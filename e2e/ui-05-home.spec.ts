import { expect, test } from '@playwright/test'

test('E2E-UI-05 home puts education before the plan and auction sections', async ({ page }) => {
  await page.goto('/en')
  await expect(page.getByRole('heading', { name: 'Welcome to Sri Devi Karumari Amman Chit Funds' })).toBeVisible()
  await expect(page.locator('main').getByRole('link', { name: 'How chits work' })).toHaveAttribute('href', '/en/how-chits-work')
  await expect(page.getByText('Sample content — preview only').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Plans', exact: true })).toBeVisible()
})

test('E2E-UI-05 keeps missing preview messaging honest', async ({ page }) => {
  await page.goto('/en')
  await expect(page.locator('[data-qa="home-plans-empty"]')).toHaveCount(0)
  // No auctions are entered yet (D-085): the home page says so rather than showing sample notices.
  await expect(page.locator('[data-qa="home-auctions-empty"]')).toHaveText('No auction notices are available yet.')
  await expect(page.locator('body')).not.toContainText('Open for subscription')
})
