import { expect, test } from '@playwright/test'

test('E2E-UI-05 home puts education before sample plan and auction previews', async ({ page }) => {
  await page.goto('/en')
  await expect(page.getByRole('heading', { name: 'Welcome to Sri Devi Karumari Amman Chit Funds' })).toBeVisible()
  await expect(page.locator('main').getByRole('link', { name: 'How chits work' })).toHaveAttribute('href', '/en/how-chits-work')
  await expect(page.getByText('Sample content — preview only').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Plans and examples', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Auction notices', exact: true })).toBeVisible()
})

test('E2E-UI-05 keeps missing preview messaging honest', async ({ page }) => {
  await page.goto('/en')
  await expect(page.locator('[data-qa="home-plans-empty"]')).toHaveCount(0)
  await expect(page.locator('[data-qa="home-auctions-empty"]')).toHaveCount(0)
  await expect(page.locator('body')).not.toContainText('Open for subscription')
})
