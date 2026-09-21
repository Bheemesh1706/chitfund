import { expect, test } from '@playwright/test'

test('E2E-UI-02 exposes English and Tamil preview shells and preserves nested route context', async ({ page }) => {
  await page.goto('/en')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('[data-qa="shell-demo-banner"]')).toBeVisible()
  await expect(page.locator('[data-qa="shell-language-switch"]')).toHaveAttribute('href', '/ta')
  await page.goto('/en/plans')
  await expect(page.locator('[data-qa="shell-navigation"] a[href="/en/plans"]')).toHaveAttribute('aria-current', 'page')
  await expect(page.locator('[data-qa="shell-language-switch"]')).toHaveAttribute('href', '/ta/plans')
  await page.goto('/ta')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
  await page.goto('/unknown')
  await expect(page.getByText('Not Found')).toBeVisible()
})
