import { describe, expect, it } from 'vitest'
import { encryptEnquiryPayload } from '@/server/enquiry-crypto'
import { resetEnquiryBackstopForTests } from '@/server/enquiry-retention'
import { env } from '@/server/env'
import { EnquirySink } from './enquiry-sink'

type Hookable = { name?: string; hooks?: { afterRead?: ((args: never) => unknown)[] } }
const admin = { roles: ['administrator'] }
const editor = { roles: ['content_editor'] }
const sealed = () => encryptEnquiryPayload({ name: 'Meena Kumar', contactNumber: '+919876543210', contactPreference: 'phone', preferredLanguage: 'en', purpose: 'general', consentVersion: 'live-v1' }, { key: env.enquiryEncryptionKey, keyId: env.enquiryEncryptionKeyId })
const read = (field: string, user: unknown, sibling: Record<string, unknown>) => {
  const f = EnquirySink.fields.find((item) => (item as Hookable).name === field) as Hookable
  return (f.hooks!.afterRead![0] as (args: unknown) => unknown)({ req: { user }, siblingData: sibling })
}

describe('enquiry-sink admin surface', () => {
  const access = EnquirySink.access!
  const ctx = (user: unknown) => ({ req: { user } }) as never

  it('lets only administrators read or delete, and nobody create or update through access control', async () => {
    expect(await access.read!(ctx(admin))).toBe(true)
    expect(await access.delete!(ctx(admin))).toBe(true)
    for (const user of [editor, undefined, { roles: ['reviewer_publisher'] }]) {
      expect(await access.read!(ctx(user))).toBe(false)
      expect(await access.delete!(ctx(user))).toBe(false)
    }
    expect(await access.create!(ctx(admin))).toBe(false)
    expect(await access.update!(ctx(admin))).toBe(false)
  })

  it('decrypts values for a signed-in administrator only', () => {
    const doc = sealed()
    expect(read('name', admin, doc)).toBe('Meena Kumar')
    expect(read('contactNumber', admin, doc)).toBe('+919876543210')
    expect(read('name', editor, doc)).toBeUndefined()
    expect(read('name', undefined, doc)).toBeUndefined()
  })

  it('does not throw for a record whose key is no longer available', () => {
    expect(read('name', admin, { ...sealed(), encryptionKeyId: 'retired-key' })).toMatch(/cannot decrypt/)
    expect(read('contactNumber', admin, { ...sealed(), encryptionKeyId: 'retired-key' })).toBeUndefined()
  })

  it('runs the retention backstop when the admin list is read, and not on create', async () => {
    resetEnquiryBackstopForTests()
    let deletes = 0
    const req = { payload: { async delete() { deletes += 1; return { docs: [] } } } }
    const hook = EnquirySink.hooks!.beforeOperation![0] as (args: unknown) => Promise<unknown>
    await hook({ args: {}, operation: 'create', req })
    expect(deletes).toBe(0)
    await hook({ args: {}, operation: 'read', req })
    expect(deletes).toBe(1)
  })
})
