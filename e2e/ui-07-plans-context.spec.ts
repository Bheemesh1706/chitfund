import { expect, test } from '@playwright/test'

test('E2E-UI-07 applies server URL filters without an eligibility claim', async ({ page }) => {
  await page.goto('/en/plans?goal=monthly-savings&comfort=starting')
  await expect(page.locator('[data-qa="plans-filter"] select[name="goal"]')).toHaveValue('monthly-savings')
  await expect(page.getByRole('heading', { name: '₹1 lakh chit', exact: true })).toBeVisible()
  await expect(page.locator('body')).not.toContainText('You are eligible')
})

test('E2E-UI-07 carries only a known sample-plan context to Contact', async ({ page }) => {
  await page.goto('/en/plans?plan=plan%3Asample-1')
  await expect(page.locator('[data-qa="plan-context"]')).toContainText('This is not eligibility or a recommendation.')
  await expect(page.getByRole('link', { name: 'Continue to contact' })).toHaveAttribute('href', '/en/contact?plan=plan%3Asample-1')
  await page.goto('/en/plans?plan=unknown')
  await expect(page.locator('[data-qa="plan-context"]')).toHaveCount(0)
})

test('E2E-UI-07 shows the three December 2026 open groups with a seats label and no seat counts', async ({ page }) => {
  await page.goto('/en/plans')
  const cards = page.locator('[data-qa="open-group-card"]')
  await expect(cards).toHaveCount(3)
  await expect(cards.nth(0)).toContainText('₹1 lakh chit · December 2026')
  await expect(cards.nth(0)).toContainText('₹5,000 monthly')
  await expect(cards.nth(1)).toContainText('₹3 lakh chit · December 2026')
  await expect(cards.nth(1)).toContainText('₹15,000 monthly')
  await expect(cards.nth(2)).toContainText('₹20 lakh chit · December 2026')
  await expect(cards.nth(2)).toContainText('₹1,00,000 monthly')
  const statuses = page.locator('[data-qa="open-group-status"]')
  await expect(statuses).toHaveCount(3)
  for (const status of await statuses.all()) { await expect(status).toHaveText('Seats available — call to join'); await expect(status).toHaveAttribute('data-status', 'seats_available') }
  await expect(page.locator('[data-qa="open-group-call"]').first()).toHaveAttribute('href', 'tel:+919790193052')
  await expect(page.locator('[data-qa="open-groups"]')).not.toContainText(/\d+\s+(seats?|left|remaining)\b|seats?\s+(left|remaining)/i)
})

test('E2E-UI-07 shows the Tamil open-group label (unreviewed Tamil) on the Tamil route', async ({ page }) => {
  await page.goto('/ta/plans')
  await expect(page.locator('[data-qa="open-group-status"]').first()).toHaveText('இடங்கள் உள்ளன — சேர அழைக்கவும்')
  await expect(page.locator('[data-qa="open-group-card"]').first()).toContainText('டிசம்பர் 2026')
})
