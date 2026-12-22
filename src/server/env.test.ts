import { describe, expect, it } from 'vitest'
import { parseRuntimeEnv } from './env'

describe('parseRuntimeEnv', () => {
  it('uses safe local defaults for the non-production developer boundary', () => {
    const result = parseRuntimeEnv({ APP_ENV: 'local' })
    expect(result.appEnv).toBe('local')
    expect(result.mockSeedEnabled).toBe(true)
    expect(result.enquiryStorageEnabled).toBe(true)
  })

  it('defaults the public site origin to the production domain and validates overrides', () => {
    expect(parseRuntimeEnv({ APP_ENV: 'local' }).siteUrl).toBe('https://chits.fund')
    expect(parseRuntimeEnv({ APP_ENV: 'local', SITE_URL: 'https://chits.fund/' }).siteUrl).toBe('https://chits.fund')
    expect(() => parseRuntimeEnv({ APP_ENV: 'local', SITE_URL: 'chits.fund' })).toThrow('SITE_URL')
  })

  it('keeps indexing off unless SITE_INDEXING_ENABLED is exactly true', () => {
    expect(parseRuntimeEnv({ APP_ENV: 'local' }).siteIndexingEnabled).toBe(false)
    for (const value of ['', 'false', 'TRUE', '1', 'yes', 'tru']) expect(parseRuntimeEnv({ APP_ENV: 'local', SITE_INDEXING_ENABLED: value }).siteIndexingEnabled).toBe(false)
    expect(parseRuntimeEnv({ APP_ENV: 'local', SITE_INDEXING_ENABLED: 'true' }).siteIndexingEnabled).toBe(true)
  })

  it('reads the client IP from X-Forwarded-For unless CLIENT_IP_HEADER names X-Real-IP', () => {
    expect(parseRuntimeEnv({ APP_ENV: 'local' }).clientIpHeader).toBe('x-forwarded-for')
    expect(parseRuntimeEnv({ APP_ENV: 'local', CLIENT_IP_HEADER: '' }).clientIpHeader).toBe('x-forwarded-for')
    expect(parseRuntimeEnv({ APP_ENV: 'local', CLIENT_IP_HEADER: ' X-Real-IP ' }).clientIpHeader).toBe('x-real-ip')
    expect(() => parseRuntimeEnv({ APP_ENV: 'local', CLIENT_IP_HEADER: 'forwarded' })).toThrow('CLIENT_IP_HEADER')
  })

  it('rejects preview fixture seeding before any production database use', () => {
    expect(() => parseRuntimeEnv({
      APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', MOCK_SEED_ENABLED: 'true', ENQUIRY_STORAGE_ENABLED: 'false',
    })).toThrow('MOCK_SEED_ENABLED')
  })

  it('stores enquiries in production (D-060) but only with a deployment-managed encryption key', () => {
    const production = { APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', ENQUIRY_FINGERPRINT_SECRET: 'fingerprint-secret', MOCK_SEED_ENABLED: 'false', OBJECT_STORAGE_BUCKET: 'b', OBJECT_STORAGE_REGION: 'r', OBJECT_STORAGE_ACCESS_KEY_ID: 'k', OBJECT_STORAGE_SECRET_ACCESS_KEY: 's' }
    expect(() => parseRuntimeEnv(production)).toThrow('ENQUIRY_ENCRYPTION_KEY')
    const parsed = parseRuntimeEnv({ ...production, ENQUIRY_ENCRYPTION_KEY: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=' })
    expect(parsed.enquiryStorageEnabled).toBe(true)
    expect(parsed.enquiryEncryptionKeyId).toBe('production-v1')
    expect(parseRuntimeEnv({ ...production, ENQUIRY_STORAGE_ENABLED: 'false' }).enquiryStorageEnabled).toBe(false)
  })

  it('honours the legacy PREVIEW_ENQUIRY_SINK_ENABLED name only when the new name is unset', () => {
    expect(parseRuntimeEnv({ APP_ENV: 'local', PREVIEW_ENQUIRY_SINK_ENABLED: 'false' }).enquiryStorageEnabled).toBe(false)
    expect(parseRuntimeEnv({ APP_ENV: 'local', PREVIEW_ENQUIRY_SINK_ENABLED: 'false', ENQUIRY_STORAGE_ENABLED: 'true' }).enquiryStorageEnabled).toBe(true)
  })

  it('requires a deployment-managed encryption key in preview', () => {
    expect(() => parseRuntimeEnv({ APP_ENV: 'preview' })).toThrow('ENQUIRY_ENCRYPTION_KEY')
  })

  it('requires explicit production secrets and database configuration', () => {
    expect(() => parseRuntimeEnv({ APP_ENV: 'production', MOCK_SEED_ENABLED: 'false', ENQUIRY_STORAGE_ENABLED: 'false' })).toThrow('DATABASE_URL')
  })

  it('checks required production object storage only after core database and secret configuration is present', () => {
    expect(() => parseRuntimeEnv({
      APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', ENQUIRY_FINGERPRINT_SECRET: 'fingerprint-secret',
      MOCK_SEED_ENABLED: 'false', ENQUIRY_STORAGE_ENABLED: 'false',
    })).toThrow('OBJECT_STORAGE_BUCKET')
  })

  it('passes a custom S3 endpoint and path-style addressing through for S3-compatible providers such as a Railway bucket', () => {
    const production = {
      APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', ENQUIRY_FINGERPRINT_SECRET: 'fingerprint-secret',
      MOCK_SEED_ENABLED: 'false', ENQUIRY_ENCRYPTION_KEY: 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=',
      OBJECT_STORAGE_BUCKET: 'b', OBJECT_STORAGE_REGION: 'auto', OBJECT_STORAGE_ACCESS_KEY_ID: 'k', OBJECT_STORAGE_SECRET_ACCESS_KEY: 's',
    }
    const plain = parseRuntimeEnv(production).objectStorage
    expect(plain.endpoint).toBeUndefined()
    expect(plain.forcePathStyle).toBe(false)
    const custom = parseRuntimeEnv({
      ...production, OBJECT_STORAGE_ENDPOINT: ' https://t3.storageapi.dev ', OBJECT_STORAGE_FORCE_PATH_STYLE: 'true',
    }).objectStorage
    expect(custom.endpoint).toBe('https://t3.storageapi.dev')
    expect(custom.forcePathStyle).toBe(true)
    expect(() => parseRuntimeEnv({ ...production, OBJECT_STORAGE_FORCE_PATH_STYLE: 'yes' })).toThrow('boolean')
  })
})
