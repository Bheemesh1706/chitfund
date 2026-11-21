import { expect, test } from '@playwright/test'

// Customer-facing copy must not expose internal workflow or evidence status. Preview-only notes (demo banner,
// sample labels, the generated-at line) and the mock auction records are removed first: none of them render when APP_ENV is production.
const internal = /owner[- ]supplied|owner draft|\bdraft\b|awaiting|pending|publication approval|source-backed|workflow|evidence|attest|\bCMS\b|உரிமையாளர் வழங்கிய|வரைவு|நிலுவையில்/i
const paths = ['', '/about', '/how-chits-work', '/plans', '/why-us', '/auctions', '/auctions/current', '/auctions/upcoming', '/branch', '/faqs', '/contact', '/legal/privacy', '/legal/terms', '/legal/grievance', '/legal/accessibility', '/legal/regulatory-disclosures']

for (const locale of ['en', 'ta'] as const) {
  test(`E2E-UI-15 ${locale} pages carry no internal workflow wording`, async ({ page }) => {
    for (const path of paths) {
      await page.goto(`/${locale}${path}`)
      const text = await page.evaluate(() => {
        // Work on a copy so the live page keeps hydrating. Mock auction records are preview data and never ship.
        const copy = document.querySelector('[data-qa="public-surface"]')!.cloneNode(true) as HTMLElement
        for (const node of copy.querySelectorAll('[data-qa="shell-demo-banner"], .sample-label, .generated-at, .site-footer > .shell > p, article[data-qa^="auction-"]')) node.remove()
        return copy.textContent ?? ''
      })
      expect(text.length, `${locale}${path}`).toBeGreaterThan(100)
      expect(text, `${locale}${path}`).not.toMatch(internal)
    }
  })
}
