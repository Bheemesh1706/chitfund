import { expect, test } from '@playwright/test'
test('E2E-UI-04 state components avoid raw placeholders and Tamil fallback', async ({ page }) => { await page.goto('/ta'); await expect(page.locator('[data-qa="screen-home-state"]')).toContainText('மாதிரி தகவல்'); await expect(page.locator('body')).not.toContainText('[[PLACEHOLDER:') })
