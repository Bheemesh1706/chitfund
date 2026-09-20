import { expect, test } from '@playwright/test'

test('E2E-UI-04 reaches a Tamil approval-pending state without English regulated fallback or raw placeholders', async ({ page }) => {
  // The mock legal document deliberately has no Tamil approval. This is the
  // reachable governed state rather than an invented home-page fallback.
  await page.goto('/ta/legal/privacy')
  await expect(page.locator('[data-qa="screen-legal-privacy-frame"]')).toHaveAttribute('data-state', 'approval-pending')
  await expect(page.locator('body')).toContainText('தமிழ் உள்ளடக்கம்')
  await expect(page.locator('body')).not.toContainText('[[PLACEHOLDER:')
  await expect(page.locator('body')).not.toContainText('Privacy notice')
})
