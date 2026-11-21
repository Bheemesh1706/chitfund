import { expect, test } from '@playwright/test'

async function fillValidForm(page: import('@playwright/test').Page) {
  await page.getByLabel('Your name').fill('Preview Visitor')
  await page.getByLabel('Contact preference').selectOption('phone')
  await page.getByLabel('Phone or WhatsApp number').fill('+91 9876543210')
  await page.getByLabel('Purpose').selectOption('general')
  await page.getByRole('button', { name: 'Add optional details' }).click()
  await page.getByLabel(/Message/).fill('Please retain this preview message.')
  await page.getByRole('checkbox').check()
}

test('E2E-UI-10 preserves Other purpose in the enquiry request', async ({ page }) => {
  let requestBody: { purpose?: string } | undefined
  await page.route('**/api/enquiries', async (route) => {
    requestBody = route.request().postDataJSON() as { purpose?: string }
    await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ reference: 'PV-E2E-OTHER', mode: 'preview-sink' }) })
  })
  await page.goto('/en/contact')
  await fillValidForm(page)
  await page.getByLabel('Purpose').selectOption('other')
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await expect(page.locator('[data-qa="enquiry-success"]')).toBeVisible()
  expect(requestBody?.purpose).toBe('other')
})

test('E2E-UI-10 starts required choices unselected, localizes Tamil, and reveals optional details progressively', async ({ page }) => {
  await page.goto('/en/contact')
  await expect(page.getByLabel('Contact preference')).toHaveValue('')
  await expect(page.getByLabel('Purpose')).toHaveValue('')
  await expect(page.getByLabel('Preferred language')).toHaveValue('en')
  await expect(page.getByLabel('Purpose').getByRole('option', { name: 'Other' })).toBeAttached()
  await expect(page.locator('[data-qa="enquiry-optional-fields"]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Add optional details' }).click()
  await expect(page.locator('[data-qa="enquiry-optional-fields"]')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Privacy notice' })).toHaveAttribute('href', '/en/legal/privacy')
  await page.goto('/ta/contact')
  await expect(page.getByRole('heading', { name: 'கிளையை தொடர்புகொள்ளவும்' })).toBeVisible()
  await expect(page.getByLabel('தொடர்பு விருப்பம்')).toHaveValue('')
  await expect(page.getByLabel('விருப்ப மொழி')).toHaveValue('ta')
  await expect(page.getByRole('link', { name: 'தனியுரிமை அறிவிப்பு' })).toHaveAttribute('href', '/ta/legal/privacy')
})

test('E2E-UI-10 prevents duplicate pending submits and announces protected-sink success', async ({ page }) => {
  let fulfill: (() => void) | undefined
  let calls = 0
  await page.route('**/api/enquiries', async (route) => { calls += 1; await new Promise<void>((resolve) => { fulfill = resolve }); await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ reference: 'PV-E2E-1', mode: 'preview-sink' }) }) })
  await page.goto('/en/contact?plan=plan%3Asample-1')
  await fillValidForm(page)
  const submit = page.getByRole('button', { name: 'Save preview enquiry' })
  await submit.click()
  await expect(page.getByRole('button', { name: 'Saving preview enquiry…' })).toBeDisabled()
  await page.locator('[data-qa="enquiry-form"]').evaluate((form) => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
  expect(calls).toBe(1)
  fulfill?.()
  await expect(page.locator('[data-qa="enquiry-success"]')).toContainText('PV-E2E-1')
  await expect(page.locator('[data-qa="enquiry-success"]')).toContainText('no branch message was sent')
})

test('E2E-UI-10 links validation errors and retains values across rate, spam and unavailable states', async ({ page }) => {
  let status = 422
  await page.route('**/api/enquiries', async (route) => { const body = status === 422 ? { errors: { name: 'name', contactNumber: 'contactNumber' } } : status === 429 ? { error: 'try_again_later' } : status === 400 ? { error: 'could_not_save' } : { error: 'temporarily_unavailable' }; await route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) }) })
  await page.goto('/en/contact')
  await fillValidForm(page)
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await expect(page.locator('[data-qa="enquiry-error-summary"]')).toBeFocused()
  await expect(page.getByLabel('Your name')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Your name')).toHaveAttribute('aria-describedby', /name-error/)
  status = 429
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await expect(page.locator('[data-qa="enquiry-rate"]')).toContainText('try again later')
  await expect(page.locator('[data-qa="enquiry-rate"]')).not.toContainText('seconds')
  await expect(page.getByLabel(/Message/)).toHaveValue('Please retain this preview message.')
  status = 400
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await expect(page.locator('[data-qa="enquiry-spam"]')).toContainText('could not save')
  status = 503
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await expect(page.locator('[data-qa="enquiry-unavailable"]')).toContainText('temporarily unavailable')
  await expect(page.getByLabel('Your name')).toHaveValue('Preview Visitor')
})

test('E2E-UI-10 Edit restores success values and Start new clears them including consent', async ({ page }) => {
  await page.route('**/api/enquiries', async (route) => route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ reference: 'PV-E2E-2', mode: 'preview-sink' }) }))
  await page.goto('/en/contact')
  await fillValidForm(page)
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await page.getByRole('button', { name: 'Edit' }).click()
  await expect(page.getByLabel('Your name')).toHaveValue('Preview Visitor')
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await page.getByRole('button', { name: 'Start new' }).click()
  await expect(page.getByLabel('Your name')).toHaveValue('')
  await expect(page.getByRole('checkbox')).not.toBeChecked()
})

test('E2E-UI-10 carries a hidden honeypot that people cannot reach, and sends it empty', async ({ page }) => {
  let requestBody: { website?: unknown } | undefined
  await page.route('**/api/enquiries', async (route) => { requestBody = route.request().postDataJSON() as { website?: unknown }; await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ reference: 'PV-E2E-HP', mode: 'preview-sink' }) }) })
  await page.goto('/en/contact')
  const trap = page.locator('[data-qa="enquiry-honeypot"] input[name="website"]')
  await expect(trap).toHaveCount(1)
  await expect(trap).toHaveAttribute('tabindex', '-1')
  await expect(trap).toHaveAttribute('autocomplete', 'off')
  await expect(page.locator('[data-qa="enquiry-honeypot"]')).toHaveAttribute('aria-hidden', 'true')
  expect(await trap.evaluate((el) => el.getBoundingClientRect().right)).toBeLessThan(0)
  await fillValidForm(page)
  await page.getByRole('button', { name: 'Save preview enquiry' }).click()
  await expect(page.locator('[data-qa="enquiry-success"]')).toBeVisible()
  expect(requestBody?.website).toBe('')
})

test('E2E-UI-10 rejects an automated fill of the honeypot at the real endpoint and stores nothing', async ({ request }) => {
  const response = await request.post('/api/enquiries', { headers: { 'idempotency-key': '123e4567-e89b-42d3-a456-426614174099' }, data: { name: 'Bot Visitor', contactPreference: 'phone', contactNumber: '+919876543210', preferredLanguage: 'en', purpose: 'general', consent: true, consentVersion: 'preview-v1', submittedAt: Date.now() - 5000, website: 'https://spam.example' } })
  expect(response.status()).toBe(400)
  expect(await response.json()).toEqual({ error: 'could_not_save' })
})

test('E2E-UI-10 states the 6-month retention in the consent text in English and Tamil', async ({ page }) => {
  await page.goto('/en/contact')
  await expect(page.locator('.consent-field')).toContainText('deleted automatically 6 months after they are created')
  await page.goto('/ta/contact')
  await expect(page.locator('.consent-field')).toContainText('6 மாதங்களுக்குப் பிறகு தானாக நீக்கப்படும்')
})
