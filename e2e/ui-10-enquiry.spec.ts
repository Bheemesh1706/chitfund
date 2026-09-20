import { expect, test } from '@playwright/test'

async function fillValidForm(page: import('@playwright/test').Page) {
  await page.getByLabel('Your name').fill('Preview Visitor')
  await page.getByLabel('Phone or WhatsApp number').fill('+91 9876543210')
  await page.getByLabel('Message (optional)').fill('Please retain this preview message.')
  await page.getByText('I consent to saving this preview enquiry in the protected test sink.').click()
}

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
  await expect(page.getByLabel('Message (optional)')).toHaveValue('Please retain this preview message.')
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
