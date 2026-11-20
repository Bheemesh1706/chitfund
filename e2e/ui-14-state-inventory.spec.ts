import { expect, test } from '@playwright/test'

const screens = [
  ['', 'home'],
  ['/about', 'about'],
  ['/how-chits-work', 'how-chits-work'],
  ['/plans', 'plans'],
  ['/why-us', 'why-us'],
  ['/auctions', 'auctions'],
  ['/auctions/current', 'auctions-current'],
  ['/auctions/upcoming', 'auctions-upcoming'],
  ['/branch', 'branch'],
  ['/faqs', 'faqs'],
  ['/contact', 'contact'],
  ['/legal/privacy', 'legal-privacy'],
  ['/legal/terms', 'legal-terms'],
  ['/legal/grievance', 'legal-grievance'],
  ['/legal/accessibility', 'legal-accessibility'],
  ['/legal/regulatory-disclosures', 'legal-regulatory-disclosures'],
] as const

for (const [path, key] of screens) {
  test(`E2E-UI-14 pins ${key} success, empty, loading and error screen states`, async ({ page }) => {
    await page.goto(`/en${path}`)
    await expect(page.locator(`[data-qa="screen-${key}-frame"]`)).toHaveCount(1)
    await expect(page.locator(`[data-qa="screen-${key}-frame"]`)).toBeVisible()

    for (const state of ['empty', 'loading', 'error'] as const) {
      await page.goto(`/en${path}?__previewState=${state}`)
      const panel = page.locator(`[data-qa="screen-${key}-state"]`)
      await expect(panel).toHaveCount(1)
      await expect(panel).toBeVisible()
      await expect(page.locator(`[data-qa="screen-${key}-preview-state"]`)).toHaveAttribute('data-preview-state', state)
      if (state === 'loading') await expect(panel).toHaveText(/Loading sample information/)
      if (state === 'error') await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible()
    }
  })
}

test('E2E-UI-14 reaches the home empty-highlight and education unavailable recovery states', async ({ page }) => {
  await page.goto('/en?__previewState=empty')
  await expect(page.getByRole('heading', { name: 'No published preview highlights' })).toBeVisible()
  await expect(page.locator('[data-qa="screen-home-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-home-state"]')).toBeVisible()

  await page.goto('/en/how-chits-work?__previewState=unavailable')
  await expect(page.locator('[data-qa="screen-how-chits-work-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-how-chits-work-state"]')).toBeVisible()
  await expect(page.getByText('Information is temporarily unavailable')).toBeVisible()
})

test('E2E-UI-14 pins stale and unavailable auction safety recovery', async ({ page }) => {
  await page.goto('/en/auctions/current?__previewAuctionScenario=stale')
  await expect(page.locator('[data-qa="auction-stale-preview"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="auction-stale-preview"]')).toContainText('Confirm with the branch before making plans')
  await page.goto('/en/auctions/current?__previewState=unavailable')
  await expect(page.locator('[data-qa="screen-auctions-current-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-auctions-current-state"]')).toContainText('Information is temporarily unavailable')
  const recovery = page.locator('[data-qa="auction-unavailable-recovery"]')
  await expect(recovery).toContainText('Verified direct contact details are not available yet')
  await expect(recovery.getByRole('link', { name: 'Branch information' })).toHaveAttribute('href', '/en/branch')
  await expect(recovery.getByRole('link', { name: 'Preview enquiry' })).toHaveAttribute('href', '/en/contact')
})

test('E2E-UI-14 uses the locale error boundary reset callback and keeps home recovery', async ({ page }, testInfo) => {
  await page.goto(`/en?__previewThrow=retry-${testInfo.project.name}-${testInfo.workerIndex}-${Date.now()}`)
  await expect(page.locator('[data-qa="route-error-recovery"]')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Go to home' })).toHaveAttribute('href', '/en')
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.getByRole('heading', { name: 'Welcome to Sri Devi Karumari Amman Chit Funds' })).toBeVisible()
})

test('E2E-UI-14 keeps staff review and enquiry-sink scenarios outside the public surface', async ({ page }) => {
  await page.goto('/en')
  await expect(page.locator('[data-qa="public-surface"]')).toBeVisible()
  await expect(page.locator('a[href*="/admin"], a[href*="enquiry-sink"]')).toHaveCount(0)
  // Actual staff scenarios (empty/loading/denied/gates/version/sink) are
  // exercised in Payload role/access unit contracts; this public-browser
  // contract verifies their mandatory boundary rather than fabricating them.
})
