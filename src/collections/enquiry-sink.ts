import type { CollectionConfig, Field, FieldHook } from 'payload'
import { hasRole } from '@/access/roles'
import { decryptEnquiryPayload, type EnquirySecretPayload } from '@/server/enquiry-crypto'
import { purgeExpiredEnquiriesBackstop } from '@/server/enquiry-retention'
import { env } from '@/server/env'

const administratorOnly = ({ req }: { req: { user?: unknown } }) => hasRole(req.user, 'administrator')

/**
 * Staff view of one encrypted field. Decrypts only for a signed-in administrator in
 * the admin session; every other caller (including overrideAccess jobs) gets nothing.
 */
const decryptedField = (name: keyof EnquirySecretPayload, label: string): Field => {
  const afterRead: FieldHook = ({ req, siblingData }) => {
    if (!hasRole(req.user, 'administrator')) return undefined
    const sealed = siblingData as { encryptedPayload?: string; encryptionKeyId?: string }
    if (!sealed.encryptedPayload || !sealed.encryptionKeyId) return undefined
    try { return decryptEnquiryPayload(sealed.encryptedPayload, sealed.encryptionKeyId, { key: env.enquiryEncryptionKey, keyId: env.enquiryEncryptionKeyId })[name] }
    catch { return name === 'name' ? '(cannot decrypt: key unavailable or ID changed)' : undefined }
  }
  return { name, type: 'text', label, virtual: true, admin: { readOnly: true }, access: { read: administratorOnly, create: () => false, update: () => false }, hooks: { afterRead: [afterRead] } }
}

/**
 * Private enquiry store (D-060). Created only by the server route; readable and
 * deletable only by administrators in Payload admin; records are deleted 6 months
 * after creation (src/server/enquiry-retention.ts). No email or WhatsApp delivery.
 */
export const EnquirySink: CollectionConfig = {
  slug: 'enquiry-sink',
  access: { create: () => false, read: administratorOnly, update: () => false, delete: administratorOnly },
  admin: { useAsTitle: 'reference', hidden: ({ user }) => !hasRole(user, 'administrator'), defaultColumns: ['reference', 'name', 'contactNumber', 'purpose', 'createdAt'], description: 'Visitor enquiries. Stored encrypted and deleted automatically 6 months after they are created. Nothing is sent by email or WhatsApp.' },
  hooks: {
    // Backstop for the scheduled purge: opening the list also removes anything expired.
    beforeOperation: [async ({ args, operation, req }) => { if (operation === 'read') await purgeExpiredEnquiriesBackstop(req.payload as never); return args }],
  },
  fields: [
    { name: 'reference', type: 'text', required: true, unique: true },
    decryptedField('name', 'Name'), decryptedField('contactNumber', 'Phone or WhatsApp number'), decryptedField('contactPreference', 'Contact preference'),
    decryptedField('preferredLanguage', 'Preferred language'), decryptedField('purpose', 'Purpose'), decryptedField('budget', 'Budget context'),
    decryptedField('locality', 'Locality'), decryptedField('message', 'Message'),
    // Submitted values are stored only in this authenticated ciphertext. The
    // key ID permits rotation without putting a secret in the database.
    { name: 'encryptedPayload', type: 'textarea', required: true, admin: { hidden: true } }, { name: 'encryptionKeyId', type: 'text', required: true, admin: { readOnly: true } },
    { name: 'planStableKey', type: 'text' }, { name: 'consentAt', type: 'date', required: true },
    { name: 'mode', type: 'text', required: true, defaultValue: 'preview' }, { name: 'spamDisposition', type: 'text', required: true, defaultValue: 'accepted' },
    { name: 'requestFingerprint', type: 'text', required: true, admin: { hidden: true } }, { name: 'idempotencyKey', type: 'text', required: true, unique: true, admin: { hidden: true } },
  ],
}
