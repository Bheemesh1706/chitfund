import { expect, test } from '@playwright/test'

test('E2E-UI-06 How keeps a four-step process, obligations, glossary and the approved arithmetic example', async ({ page }) => {
  await page.goto('/en/how-chits-work')
  await expect(page.locator('[data-qa="education-how"] ol li')).toHaveCount(4)
  await expect(page.locator('[data-qa="illustrative-example"]')).toContainText('10 example members × ₹1,000 each = ₹10,000')
  await expect(page.locator('[data-qa="glossary-pending"]')).toBeVisible()
  await expect(page.locator('[data-qa="cms-page-blocks"]')).toBeVisible()
})

test('E2E-UI-06 uses distinct CMS-backed About and Why structures with honest recovery content', async ({ page }) => {
  await page.goto('/en/about')
  await expect(page.locator('[data-qa="education-about"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Verified incorporation evidence' })).toBeVisible()
  await expect(page.locator('[data-qa="cms-page-blocks"]')).toBeVisible()
  await page.goto('/en/why-us')
  await expect(page.locator('[data-qa="education-why"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Verification checklist' })).toBeVisible()
  await expect(page.locator('[data-qa="cms-page-blocks"]')).toBeVisible()
})
