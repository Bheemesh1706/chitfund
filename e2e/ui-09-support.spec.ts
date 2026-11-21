import { expect, test } from '@playwright/test'

test('E2E-UI-09 filters server-provided FAQ records and uses keyboard-native disclosures', async ({ page }) => {
  await page.goto('/en/faqs')
  const search = page.getByRole('searchbox', { name: 'Search questions' })
  await expect(page.locator('details')).toHaveCount(6)
  await search.fill('open for subscription')
  await expect(page.locator('details')).toHaveCount(1)
  const disclosure = page.locator('details').first()
  await disclosure.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(disclosure).toHaveAttribute('open', '')
})

test('E2E-UI-09 shows owner-confirmed branch contact and directions link, and keeps Tamil support pending', async ({ page }) => {
  await page.goto('/en/branch')
  const directions = page.locator('[data-qa="branch-directions-link"]')
  await expect(directions).toHaveAttribute('href', 'https://maps.app.goo.gl/WvPpFNKZD6A5xLAB7')
  await expect(directions).toHaveAttribute('target', '_blank')
  await expect(directions).toHaveAttribute('rel', /noopener/)
  await expect(page.getByRole('button', { name: 'Directions not available yet' })).toHaveCount(0)
  await expect(page.locator('[data-qa="screen-branch-frame"] a[href="tel:+919790193052"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-branch-frame"] a[href="mailto:devikarumariamman.chit@gmail.com"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-branch-frame"] a[href*="wa.me"], [data-qa="screen-branch-frame"] a[href*="whatsapp"]')).toHaveCount(0)
  await expect(page.locator('[data-qa="contact-details"]')).toContainText('Monday to Saturday')
  await page.goto('/ta/faqs')
  await expect(page.locator('[data-qa="screen-faqs-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-faqs-state"]')).toContainText('இந்தப் பக்கம் இன்னும் தமிழில் கிடைக்கவில்லை')
  await expect(page.locator('body')).not.toContainText('Frequently asked questions')
})

test('E2E-UI-09 keeps pending legal material out of the preview', async ({ page }) => {
  await page.goto('/en/legal/privacy')
  await expect(page.locator('[data-qa="screen-legal-privacy-state"]')).toHaveCount(1)
  await expect(page.locator('[data-qa="screen-legal-privacy-state"]')).toContainText('This page is not available yet')
  await expect(page.locator('body')).not.toContainText('This document is not legally approved')
  await expect(page.locator('body')).not.toContainText('[[CA to confirm')
  await expect(page.locator('body')).not.toContainText('Digital Personal Data Protection Act')
})
