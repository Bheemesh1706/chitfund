import type { CollectionConfig } from 'payload'

/** Private operational store. It has no public REST or Local API access path. */
export const EnquirySink: CollectionConfig = {
  slug: 'enquiry-sink',
  access: { create: () => false, read: () => false, update: () => false, delete: () => false },
  admin: { useAsTitle: 'reference', hidden: true },
  fields: [
    { name: 'reference', type: 'text', required: true, unique: true },
    // Submitted values are stored only in this authenticated ciphertext. The
    // key ID permits rotation without putting a secret in the database.
    { name: 'encryptedPayload', type: 'textarea', required: true }, { name: 'encryptionKeyId', type: 'text', required: true },
    { name: 'planStableKey', type: 'text' }, { name: 'consentAt', type: 'date', required: true },
    { name: 'mode', type: 'text', required: true, defaultValue: 'preview' }, { name: 'spamDisposition', type: 'text', required: true, defaultValue: 'accepted' },
    { name: 'requestFingerprint', type: 'text', required: true }, { name: 'idempotencyKey', type: 'text', required: true, unique: true },
  ],
}
