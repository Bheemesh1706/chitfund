import { execFileSync } from 'node:child_process'
import { expect, test } from '@playwright/test'

// Approving Tamil for a legal document must publish its Tamil page (D-074); until then the page stays "not available in Tamil yet".
// The approval is set directly in the database, then restored, so this runs only against a throwaway database
// (the database name must contain "e2e") on the desktop project (one writer), and is skipped otherwise. While approved, the English
// body is replaced by plain text too, because the document status is shared by both locales and other specs read the English page.
const databaseUrl = process.env.DATABASE_URL ?? ''
const throwaway = /\/[^/?]*e2e[^/?]*(\?|$)/i.test(databaseUrl)
const KIND = 'accessibility'
const TITLE = 'அணுகல்தன்மை சோதனை தலைப்பு'
const BODY = 'இது சோதனைக்கான தமிழ் உரை.'

const sql = (statement: string) => execFileSync('psql', [databaseUrl, '-v', 'ON_ERROR_STOP=1', '-At', '-c', statement], { encoding: 'utf8' })
const latestVersion = `(select id from _legal_documents_v where version_kind = '${KIND}' and latest = true)`

test.describe.configure({ mode: 'serial' })

test('E2E-UI-16 renders an approved Tamil legal page, and only an approved one, and lists it in the sitemap', async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop' || !throwaway, 'needs the desktop project and a DATABASE_URL naming a throwaway "e2e" database')
  const original = sql(`select version_tamil_review_status, version_document_status from _legal_documents_v where id = ${latestVersion}`).trim()
  const [tamilReview, documentStatus] = original.split('|')
  const originalTamil = JSON.parse(sql(`select coalesce(json_build_object('title', version_title, 'body', version_body)::text, '{}') from _legal_documents_v_locales where _parent_id = ${latestVersion} and _locale = 'ta'`).trim() || '{}')
  const originalEnglish = JSON.parse(sql(`select coalesce(json_build_object('title', version_title, 'body', version_body)::text, '{}') from _legal_documents_v_locales where _parent_id = ${latestVersion} and _locale = 'en'`).trim() || '{}')
  const quote = (value: string) => `'${value.replace(/'/g, "''")}'`

  try {
    // 1. Not approved for Tamil: the Tamil page is the not-available state and stays out of the sitemap.
    await page.goto(`/ta/legal/${KIND}`)
    await expect(page.locator(`[data-qa="screen-legal-${KIND}-frame"]`)).toHaveAttribute('data-state', 'approval-pending')
    await expect(page.locator('body')).not.toContainText(BODY)
    expect(await (await request.get('/sitemap.xml')).text()).not.toContain(`/ta/legal/${KIND}`)

    // 2. Tamil approved (and a Tamil title and body present): the Tamil document renders, in Tamil only.
    sql(`update _legal_documents_v set version_tamil_review_status = 'approved', version_document_status = 'approved-preview' where id = ${latestVersion};
      update _legal_documents_v_locales set version_title = ${quote(TITLE)}, version_body = ${quote(BODY)} where _parent_id = ${latestVersion} and _locale = 'ta';
      update _legal_documents_v_locales set version_body = 'Plain English test text for the accessibility page.' where _parent_id = ${latestVersion} and _locale = 'en'`)
    await page.goto(`/ta/legal/${KIND}`)
    await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
    await expect(page.getByRole('heading', { level: 1, name: TITLE })).toBeVisible()
    await expect(page.locator('[data-qa="legal-body"]')).toContainText(BODY)
    await expect(page.locator(`[data-qa="screen-legal-${KIND}-frame"]`)).not.toHaveAttribute('data-state', 'approval-pending')
    await expect(page.getByRole('link', { name: 'கிளையை தொடர்புகொள்ளவும்' })).toBeVisible()
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('main')).not.toContainText('Contact the branch')
    expect(await (await request.get('/sitemap.xml')).text()).toContain(`/ta/legal/${KIND}`)

    // 3. The English page of the same document follows its own status, unaffected by the Tamil approval.
    await page.goto(`/en/legal/${KIND}`)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('main h1')).toHaveCount(1)

    // 4. Tamil approval withdrawn: back to the not-available state, no English fallback.
    sql(`update _legal_documents_v set version_tamil_review_status = 'pending' where id = ${latestVersion}`)
    await page.goto(`/ta/legal/${KIND}`)
    await expect(page.locator(`[data-qa="screen-legal-${KIND}-frame"]`)).toHaveAttribute('data-state', 'approval-pending')
    await expect(page.locator('body')).not.toContainText(BODY)
  } finally {
    sql(`update _legal_documents_v set version_tamil_review_status = ${quote(tamilReview)}, version_document_status = ${quote(documentStatus)} where id = ${latestVersion};
      update _legal_documents_v_locales set version_title = ${quote(originalTamil.title ?? '')}, version_body = ${quote(originalTamil.body ?? '')} where _parent_id = ${latestVersion} and _locale = 'ta';
      update _legal_documents_v_locales set version_title = ${quote(originalEnglish.title ?? '')}, version_body = ${quote(originalEnglish.body ?? '')} where _parent_id = ${latestVersion} and _locale = 'en'`)
  }
})
