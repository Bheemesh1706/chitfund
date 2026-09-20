import { expect, test } from '@playwright/test'

test('E2E-UI-08 distinguishes current and upcoming notices at the fixed preview clock', async ({ page }) => {
  await page.goto('/en/auctions/current')
  await expect(page.getByRole('heading', { name: 'Current auction notices' })).toBeVisible()
  await expect(page.locator('[data-qa="auction-in_progress"]')).toBeVisible()
  await page.goto('/en/auctions/upcoming')
  await expect(page.getByRole('heading', { name: 'Upcoming auction notices' })).toBeVisible()
  await expect(page.locator('[data-qa="auction-scheduled"]')).toHaveCount(2)
})

test('E2E-UI-08 keeps invalid date/filter, expired, postponed and cancelled states explicit', async ({ page }) => {
  await page.goto('/en/auctions/current?from=invalid-date')
  await expect(page.locator('[data-qa="auction-invalid-filters"]')).toBeVisible()
  await expect(page.locator('[data-qa="auction-expired-copy"]')).toContainText('not shown as current')
  await expect(page.locator('[data-qa="auction-postponed"]')).toContainText('No replacement date is implied.')
  await expect(page.locator('[data-qa="auction-cancelled"]')).toContainText('No replacement date is implied.')
})

test('E2E-UI-08 uses URL filters and pagination links', async ({ page }) => {
  await page.goto('/en/auctions/upcoming?group=SAMPLE-GROUP-1')
  await expect(page.locator('[data-qa="auction-filter"] select[name="group"]')).toHaveValue('SAMPLE-GROUP-1')
  await expect(page.getByRole('link', { name: 'Reset' })).toHaveAttribute('href', '/en/auctions/upcoming')
})
