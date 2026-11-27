import { expect, test } from '@playwright/test'

// The privacy notice says the pages visitors read set no cookies (D-080). Fail here if a public page ever starts to.
const paths = ['', '/about', '/how-chits-work', '/plans', '/why-us', '/auctions', '/auctions/current', '/auctions/upcoming', '/branch', '/faqs', '/contact', '/legal/privacy', '/legal/terms', '/legal/grievance', '/legal/accessibility', '/legal/regulatory-disclosures']

for (const locale of ['en', 'ta']) {
  test(`E2E-UI-18 public pages set no cookies (${locale})`, async ({ page, context }) => {
    for (const path of paths) {
      const response = await page.goto(`/${locale}${path}`)
      expect(await response?.headerValue('set-cookie'), `${locale}${path} set-cookie header`).toBeNull()
    }
    expect(await context.cookies(), `${locale} browser cookies`).toEqual([])
  })
}
