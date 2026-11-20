import { expect, test } from '@playwright/test'

for (const width of [320, 760, 1280]) {
  test(`E2E-UI-13 keeps the preview polished and accessible at ${width}px`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/ta')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
    await expect(page.locator('[data-qa="shell-identity"]')).toHaveAccessibleName(/ஸ்ரீ தேவி கருமாரி அம்மன் சீட்டு நிதி/)
    const logo = page.locator('[data-qa="shell-identity"] img')
    await expect(logo).toHaveAttribute('alt', '')
    const ratio = await logo.evaluate((image) => image.clientWidth / image.clientHeight)
    expect(ratio).toBeCloseTo(1, 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy()
    // macOS WebKit only moves focus to links with Option+Tab.
    await page.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab')
    await expect(page.locator(':focus')).toBeVisible()
  })
}

test('E2E-UI-13 exposes an icon and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/en')
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', /sri-devi-karumari-amman-logo\.jpeg/)
  await expect(page.locator('.ui-skeleton')).toHaveCount(0)
  const duration = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--motion-off').trim())
  expect(duration).toMatch(/^0(ms|s)$/)
})

test('E2E-UI-13 has long Tamil wrapping and a minimum heading contrast assertion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/ta/how-chits-work')
  await expect(page.locator('main')).toHaveCount(1)
  await expect(page.locator('main')).toContainText('அங்கீகரிக்கப்பட்ட தமிழ் விளக்க உதாரணம்')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy()
  const contrast = await page.locator('h1').evaluate((heading) => {
    const rgb = (value: string) => value.match(/\d+/g)!.slice(0, 3).map(Number).map((channel) => {
      const normalized = channel / 255
      return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
    })
    const luminance = (channels: number[]) => channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
    const foreground = luminance(rgb(getComputedStyle(heading).color))
    const background = luminance(rgb(getComputedStyle(document.documentElement).backgroundColor))
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)
  })
  expect(contrast).toBeGreaterThanOrEqual(4.5)
})
