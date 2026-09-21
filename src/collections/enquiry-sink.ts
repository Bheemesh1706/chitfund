import type { CollectionConfig } from 'payload'

/** Private operational store. It has no public REST or Local API access path. */
export const EnquirySink: CollectionConfig = {
  slug: 'enquiry-sink',
  access: { create: () => false, read: () => false, update: () => false, delete: () => false },
  admin: { useAsTitle: 'reference', hidden: true },
  fields: [
    { name: 'reference', type: 'text', required: true, unique: true },
    { name: 'name', type: 'text', required: true }, { name: 'contactPreference', type: 'text', required: true },
    { name: 'contactNumber', type: 'text', required: true }, { name: 'preferredLanguage', type: 'text', required: true },
    { name: 'purpose', type: 'text', required: true }, { name: 'budget', type: 'text' }, { name: 'locality', type: 'text' }, { name: 'message', type: 'textarea' },
    { name: 'planStableKey', type: 'text' }, { name: 'consentAt', type: 'date', required: true }, { name: 'consentVersion', type: 'text', required: true },
    { name: 'mode', type: 'text', required: true, defaultValue: 'preview' }, { name: 'spamDisposition', type: 'text', required: true, defaultValue: 'accepted' },
    { name: 'requestFingerprint', type: 'text', required: true }, { name: 'idempotencyKey', type: 'text', required: true, unique: true },
  ],
}
