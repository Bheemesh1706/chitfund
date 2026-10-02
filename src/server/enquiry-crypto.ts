import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'

/**
 * Private payload stored only by the preview enquiry sink. This type never
 * crosses a public DTO or Payload collection field boundary in plaintext.
 */
export type EnquirySecretPayload = {
  name: string
  contactPreference: 'phone' | 'whatsapp'
  contactNumber: string
  preferredLanguage: 'en' | 'ta'
  purpose: 'general' | 'plan-details' | 'auction-information' | 'other'
  budget?: string
  locality?: string
  message?: string
  consentVersion: string
}

export type EnquiryEncryption = { key: string; keyId: string }

function decodeKey(value: string): Buffer {
  const normalized = value.trim()
  const key = /^[0-9a-f]{64}$/i.test(normalized)
    ? Buffer.from(normalized, 'hex')
    : Buffer.from(normalized, 'base64')
  if (key.length !== 32) throw new Error('ENQUIRY_ENCRYPTION_KEY must be a 32-byte base64 or 64-character hex key')
  return key
}

function safeKeyId(value: string): string {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/.test(value)) throw new Error('ENQUIRY_ENCRYPTION_KEY_ID must be a safe non-secret identifier')
  return value
}

/** Versioned, authenticated envelope: `v1.<base64url-iv>.<base64url-tag>.<base64url-ciphertext>`. */
export function encryptEnquiryPayload(payload: EnquirySecretPayload, config: EnquiryEncryption): { encryptedPayload: string; encryptionKeyId: string } {
  const key = decodeKey(config.key)
  const encryptionKeyId = safeKeyId(config.keyId)
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = Buffer.from(JSON.stringify(payload), 'utf8')
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()])
  const tag = cipher.getAuthTag()
  return { encryptedPayload: `v1.${iv.toString('base64url')}.${tag.toString('base64url')}.${ciphertext.toString('base64url')}`, encryptionKeyId }
}

/** Server-only recovery helper for a future authenticated operational workflow. */
export function decryptEnquiryPayload(encryptedPayload: string, encryptionKeyId: string, config: EnquiryEncryption): EnquirySecretPayload {
  if (encryptionKeyId !== safeKeyId(config.keyId)) throw new Error('Enquiry encryption key ID is not available')
  const [version, ivEncoded, tagEncoded, ciphertextEncoded, ...extra] = encryptedPayload.split('.')
  if (version !== 'v1' || !ivEncoded || !tagEncoded || !ciphertextEncoded || extra.length) throw new Error('Invalid enquiry encryption envelope')
  const decipher = createDecipheriv('aes-256-gcm', decodeKey(config.key), Buffer.from(ivEncoded, 'base64url'))
  decipher.setAuthTag(Buffer.from(tagEncoded, 'base64url'))
  const plaintext = Buffer.concat([decipher.update(Buffer.from(ciphertextEncoded, 'base64url')), decipher.final()])
  return JSON.parse(plaintext.toString('utf8')) as EnquirySecretPayload
}
