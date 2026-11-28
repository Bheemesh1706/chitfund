import { expect, test } from '@playwright/test'

// D-085: the seed holds no auction records. The owner enters real auctions in the admin panel, so these specs assert the empty state.
test('E2E-UI-08 shows an empty state on the current and upcoming pages when no auctions are entered', async ({ page }) => {
  await page.goto('/en/auctions/current')
  await expect(page.getByRole('heading', { name: 'Current auction notices' })).toBeVisible()
  await expect(page.locator('.route-state[data-qa="screen-auctions-current-state"]')).toContainText('No information to show yet')
  await expect(page.locator('article[data-qa^="auction-"]')).toHaveCount(0)
  await page.goto('/en/auctions/upcoming')
  await expect(page.getByRole('heading', { name: 'Upcoming auction notices' })).toBeVisible()
  await expect(page.locator('.route-state[data-qa="screen-auctions-upcoming-state"]')).toContainText('No information to show yet')
  await expect(page.locator('article[data-qa^="auction-"]')).toHaveCount(0)
  await page.goto('/ta/auctions/current')
  await expect(page.locator('.route-state[data-qa="screen-auctions-current-state"]')).toContainText('காட்டுவதற்குத் தகவல் இன்னும் இல்லை')
  await page.goto('/ta/auctions/upcoming')
  await expect(page.locator('.route-state[data-qa="screen-auctions-upcoming-state"]')).toContainText('காட்டுவதற்குத் தகவல் இன்னும் இல்லை')
})

test('E2E-UI-08 shows no sample or example wording on the auction pages', async ({ page }) => {
  for (const path of ['/en/auctions/current', '/en/auctions/upcoming', '/ta/auctions/current', '/ta/auctions/upcoming']) {
    await page.goto(path)
    await expect(page.locator('main[data-state="default"]')).toHaveCount(1) // the streamed loading shell is gone
    // The local-preview label (.sample-label, content-sections.tsx) is a preview-only element and does not render in production; everything else must be free of the wording.
    const text = await page.evaluate(() => { const copy = document.querySelector('main[data-state="default"]')!.cloneNode(true) as HTMLElement; copy.querySelectorAll('.sample-label').forEach((node) => node.remove()); return copy.textContent ?? '' })
    expect(text, path).not.toMatch(/sample|example|மாதிரி|உதாரண/i)
  }
})

test('E2E-UI-08 keeps invalid date/filter and expired-notice states explicit', async ({ page }) => {
  await page.goto('/en/auctions/current?from=invalid-date')
  await expect(page.locator('[data-qa="auction-invalid-filters"]')).toBeVisible()
  await expect(page.locator('[data-qa="auction-expired-copy"]')).toContainText('not shown as current')
})

test('E2E-UI-08 uses URL filters', async ({ page }) => {
  await page.goto('/en/auctions/upcoming?group=GROUP-1')
  await expect(page.locator('[data-qa="auction-filter"] select[name="group"]')).toHaveValue('GROUP-1')
  await expect(page.getByRole('link', { name: 'Reset' })).toHaveAttribute('href', '/en/auctions/upcoming')
  await page.locator('[data-qa="auction-filter"] select[name="group"]').selectOption('GROUP-2')
  await page.getByRole('button', { name: 'Apply' }).click()
  await expect(page).toHaveURL(/group=GROUP-2/)
})

test('E2E-UI-08 renders the generated-at line with the Asia/Kolkata zone', async ({ page }) => {
  await page.goto('/en/auctions/current')
  await expect(page.locator('[data-qa="auction-generated-at"]')).toContainText('Asia/Kolkata')
})
