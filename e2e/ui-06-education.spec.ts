import { expect, test } from '@playwright/test'

test('E2E-UI-06 education pages keep process, obligations and illustrative example in order', async ({ page }) => {
  await page.goto('/en/how-chits-work')
  const headings = await page.locator('main h2').allTextContents()
  expect(headings).toEqual(['Process', 'Things to confirm', 'Illustrative example'])
  await expect(page.locator('[data-qa="illustrative-example"]')).toContainText('educational example only')
})

test('E2E-UI-06 applies the established education pattern to About and Why', async ({ page }) => {
  for (const route of ['/en/about', '/en/why-us']) {
    await page.goto(route)
    await expect(page.getByText('Sample content — preview only').first()).toBeVisible()
    await expect(page.locator('[data-qa="illustrative-example"]')).toBeVisible()
  }
})
