import { expect, test } from '@playwright/test'

test('E2E-UI-07 applies server URL filters without an eligibility claim', async ({ page }) => {
  await page.goto('/en/plans?goal=monthly-savings&comfort=starting')
  await expect(page.locator('[data-qa="plans-filter"] select[name="goal"]')).toHaveValue('monthly-savings')
  await expect(page.getByRole('heading', { name: '₹1 lakh chit — example', exact: true })).toBeVisible()
  await expect(page.locator('body')).not.toContainText('You are eligible')
})

test('E2E-UI-07 carries only a known sample-plan context to Contact', async ({ page }) => {
  await page.goto('/en/plans?plan=plan%3Asample-1')
  await expect(page.locator('[data-qa="plan-context"]')).toContainText('This is not eligibility or a recommendation.')
  await expect(page.getByRole('link', { name: 'Continue to contact' })).toHaveAttribute('href', '/en/contact?plan=plan%3Asample-1')
  await page.goto('/en/plans?plan=unknown')
  await expect(page.locator('[data-qa="plan-context"]')).toHaveCount(0)
})

// Sanction pending (D-081): `chitSanctionGranted` is off in the seed, so no page invites anyone to join a group.
// The switch-on behaviour (invitations return) is covered by src/server/sanction-gate.test.ts.
const JOIN_INVITATION = /seats available|call to join|December 2026|open groups|இடங்கள் உள்ளன|சேர அழைக்கவும்|டிசம்பர் 2026|திறந்த குழுக்கள்/i

test('E2E-UI-07 shows no open groups and no join invitation while chit sanction is pending (English)', async ({ page }) => {
  await page.goto('/en/plans')
  await expect(page.locator('[data-qa="open-groups"]')).toHaveCount(0)
  await expect(page.locator('[data-qa="open-group-card"]')).toHaveCount(0)
  await expect(page.locator('[data-qa="open-group-call"]')).toHaveCount(0)
  await expect(page.locator('.page-lead')).toHaveText('The plans below are examples. Our application for sanction under the Chit Funds Act, 1982 is pending; we will announce groups here once it is granted.')
  for (const name of ['₹1 lakh chit — example', '₹3 lakh chit — example', '₹20 lakh chit — example']) await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
  await expect(page.locator('main[data-state="loading"]')).toHaveCount(0)
  await expect(page.locator('[data-qa="public-surface"]')).not.toContainText(JOIN_INVITATION)
})

test('E2E-UI-07 shows no open groups and no join invitation while chit sanction is pending (Tamil, unreviewed)', async ({ page }) => {
  await page.goto('/ta/plans')
  await expect(page.locator('[data-qa="open-groups"]')).toHaveCount(0)
  await expect(page.locator('.page-lead')).toHaveText('கீழே உள்ள திட்டங்கள் உதாரணங்கள். சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் அனுமதிக்கான எங்கள் விண்ணப்பம் நிலுவையில் உள்ளது; அது வழங்கப்பட்டதும் குழுக்களை இங்கே அறிவிப்போம்.')
  await expect(page.locator('main[data-state="loading"]')).toHaveCount(0)
  await expect(page.locator('[data-qa="public-surface"]')).not.toContainText(JOIN_INVITATION)
})

test('E2E-UI-07 keeps the join invitation off the home page and FAQs while chit sanction is pending', async ({ page }) => {
  for (const path of ['/en', '/ta', '/en/faqs', '/ta/faqs']) {
    await page.goto(path)
    await expect(page.locator('main[data-state="loading"]'), path).toHaveCount(0) // the streamed loading shell is gone: the real page is what we read
    await expect(page.locator('[data-qa="public-surface"]'), path).not.toContainText(JOIN_INVITATION)
  }
  await page.goto('/en/faqs')
  await expect(page.locator('[data-qa="public-surface"]')).toContainText('No. The plan figures are examples. Our application for sanction under the Chit Funds Act, 1982 is pending')
})
