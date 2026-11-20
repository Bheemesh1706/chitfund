import { expect, test } from '@playwright/test'

const routes = ['', '/plans', '/auctions', '/auctions/current', '/auctions/upcoming', '/branch', '/faqs', '/contact', '/legal/privacy']
const privateTerms = ['publisherapproval', 'publicationtarget', 'stablekey', 'enquiry-sink', 'staffnotes', 'governance', 'subscriber', 'kyc', 'payment']

test('E2E-UI-12 keeps the website a public informational surface', async ({ page }) => {
  for (const route of routes) {
    await page.goto(`/en${route}`)
    await expect(page.locator('[data-qa="public-surface"]')).toBeVisible()
    await expect(page.locator('a[href^="/admin"], a[href*="enquiry-sink"], a[href*="staff"]')).toHaveCount(0)
    await expect(page.locator('button, a').filter({ hasText: /\b(staff|admin|publish\w*|review\w*)\b/i })).toHaveCount(0)
    const output = (await page.locator('[data-qa="public-surface"]').innerText()).toLowerCase()
    for (const privateTerm of privateTerms) expect(output).not.toContain(privateTerm)
  }
})

test('E2E-UI-12 gives preview enquiry a public-safe outcome, not a staff record', async ({ page }) => {
  await page.goto('/en/contact')
  await expect(page.locator('form[data-qa="enquiry-form"]')).toBeVisible()
  await expect(page.locator('a[href*="/api/enquiries"], a[href*="enquiry-sink"]')).toHaveCount(0)
  await expect(page.getByText('it does not send an email or WhatsApp message.')).toBeVisible()
})
