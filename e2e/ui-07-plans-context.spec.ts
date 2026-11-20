import { expect, test } from '@playwright/test'

test('E2E-UI-07 applies server URL filters without an eligibility claim', async ({ page }) => {
  await page.goto('/en/plans?goal=monthly-savings&comfort=starting')
  await expect(page.locator('[data-qa="plans-filter"] select[name="goal"]')).toHaveValue('monthly-savings')
  await expect(page.getByRole('heading', { name: '₹1 lakh chit — owner draft', exact: true })).toBeVisible()
  await expect(page.locator('body')).not.toContainText('You are eligible')
})

test('E2E-UI-07 carries only a known sample-plan context to Contact', async ({ page }) => {
  await page.goto('/en/plans?plan=plan%3Asample-1')
  await expect(page.locator('[data-qa="plan-context"]')).toContainText('This is not eligibility or a recommendation.')
  await expect(page.getByRole('link', { name: 'Continue to contact' })).toHaveAttribute('href', '/en/contact?plan=plan%3Asample-1')
  await page.goto('/en/plans?plan=unknown')
  await expect(page.locator('[data-qa="plan-context"]')).toHaveCount(0)
})
