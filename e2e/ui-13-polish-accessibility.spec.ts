import { expect, test } from '@playwright/test'

for (const width of [320, 760, 1280]) {
  test(`E2E-UI-13 keeps the preview polished and accessible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/ta')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
    await expect(page.locator('[data-qa="shell-identity"]')).toHaveAccessibleName(/ஸ்ரீ கருமாரி அம்மன் சீட்டு நிதி/)
    const logo = page.locator('[data-qa="shell-identity"] img')
    await expect(logo).toHaveAttribute('alt', '')
    const ratio = await logo.evaluate((image) => image.clientWidth / image.clientHeight)
    expect(ratio).toBeCloseTo(1, 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy()
    await page.keyboard.press('Tab')
    await expect(page.locator(':focus')).toBeVisible()
  })
}

test('E2E-UI-13 exposes an icon and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/en')
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', /sri-karumari-amman-logo-preview\.jpeg/)
  await expect(page.locator('.ui-skeleton')).toHaveCount(0)
  const duration = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--motion-off').trim())
  expect(duration).toBe('0ms')
})
