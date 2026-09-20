import { expect, test } from '@playwright/test'
test('E2E-UI-01 token contract is available on the preview shell', async ({ page }) => { await page.goto('/en'); await expect(page.locator('[data-qa="shell-demo-banner"]')).toHaveCSS('background-color', 'rgb(245, 232, 202)'); await expect(page.locator('.enquire-link')).toHaveCSS('min-height', '44px') })
