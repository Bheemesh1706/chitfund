import { execFileSync } from 'node:child_process'
import { expect, test } from '@playwright/test'

// Chit-sanction switch (D-081). With it off (the seed default) no page invites anyone to join a group; ui-07 covers that state.
// This spec turns it on in the database, checks the invitations return in English and Tamil, then restores the value. Like ui-16 it writes
// to the database directly, so it runs only on the desktop project against a throwaway database (name contains "e2e") and is skipped otherwise.
const databaseUrl = process.env.DATABASE_URL ?? ''
const throwaway = /\/[^/?]*e2e[^/?]*(\?|$)/i.test(databaseUrl)
const sql = (statement: string) => execFileSync('psql', [databaseUrl, '-v', 'ON_ERROR_STOP=1', '-At', '-c', statement], { encoding: 'utf8' })
const latest = '(select id from _site_settings_v where latest = true)'

test.describe.configure({ mode: 'serial' })

test('E2E-UI-17 chit-sanction switch: on brings the open-group invitations back, off removes them', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop' || !throwaway, 'needs the desktop project and a DATABASE_URL naming a throwaway "e2e" database')
  const original = sql(`select version_chit_sanction_granted from _site_settings_v where id = ${latest}`).trim()
  try {
    // /en/plans streams in: until React swaps it in, the loading fallback <main> sits beside the hidden real one. One <main> means the page has settled.
    await page.goto('/en/plans')
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('[data-qa="open-group-card"]')).toHaveCount(0)

    sql(`update _site_settings_v set version_chit_sanction_granted = true where id = ${latest}`)
    await page.goto('/en/plans')
    const cards = page.locator('[data-qa="open-group-card"]')
    await expect(cards).toHaveCount(3)
    await expect(cards.nth(0)).toContainText('₹1 lakh chit · December 2026')
    await expect(cards.nth(1)).toContainText('₹3 lakh chit · December 2026')
    await expect(cards.nth(2)).toContainText('₹20 lakh chit · December 2026')
    for (const status of await page.locator('[data-qa="open-group-status"]').all()) { await expect(status).toHaveText('Seats available — call to join'); await expect(status).toHaveAttribute('data-status', 'seats_available') }
    await expect(page.locator('[data-qa="open-group-call"]').first()).toHaveAttribute('href', 'tel:+919790193052')
    await expect(page.locator('[data-qa="open-groups"]')).not.toContainText(/\d+\s+(seats?|left|remaining)\b|seats?\s+(left|remaining)/i)
    await expect(page.locator('.page-lead')).toContainText('Three groups starting December 2026 have seats available — call to join.')
    await page.goto('/en/faqs')
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('main')).toContainText('Only three groups starting in December 2026 are open')
    await page.goto('/ta/plans')
    await expect(page.locator('[data-qa="open-group-status"]').first()).toHaveText('இடங்கள் உள்ளன — சேர அழைக்கவும்')
    await expect(page.locator('[data-qa="open-group-card"]').first()).toContainText('டிசம்பர் 2026')

    sql(`update _site_settings_v set version_chit_sanction_granted = false where id = ${latest}`)
    await page.goto('/en/plans')
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('[data-qa="open-group-card"]')).toHaveCount(0)
    await expect(page.locator('main')).not.toContainText(/seats available|call to join/i)
  } finally {
    sql(`update _site_settings_v set version_chit_sanction_granted = ${original === 't' ? 'true' : 'false'} where id = ${latest}`)
  }
})
