import { describe, expect, it } from 'vitest'
import { parseRuntimeEnv } from './env'

describe('parseRuntimeEnv', () => {
  it('uses safe local defaults for the non-production developer boundary', () => {
    const result = parseRuntimeEnv({ APP_ENV: 'local' })
    expect(result.appEnv).toBe('local')
    expect(result.mockSeedEnabled).toBe(true)
    expect(result.previewEnquirySinkEnabled).toBe(true)
  })

  it('defaults the public site origin to the production domain and validates overrides', () => {
    expect(parseRuntimeEnv({ APP_ENV: 'local' }).siteUrl).toBe('https://chits.fund')
    expect(parseRuntimeEnv({ APP_ENV: 'local', SITE_URL: 'https://chits.fund/' }).siteUrl).toBe('https://chits.fund')
    expect(() => parseRuntimeEnv({ APP_ENV: 'local', SITE_URL: 'chits.fund' })).toThrow('SITE_URL')
  })

  it('rejects preview fixture seeding before any production database use', () => {
    expect(() => parseRuntimeEnv({
      APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', MOCK_SEED_ENABLED: 'true', PREVIEW_ENQUIRY_SINK_ENABLED: 'false',
    })).toThrow('MOCK_SEED_ENABLED')
  })

  it('rejects the temporary preview enquiry sink in production', () => {
    expect(() => parseRuntimeEnv({
      APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', MOCK_SEED_ENABLED: 'false', PREVIEW_ENQUIRY_SINK_ENABLED: 'true',
    })).toThrow('PREVIEW_ENQUIRY_SINK_ENABLED')
  })

  it('requires a deployment-managed encryption key in preview', () => {
    expect(() => parseRuntimeEnv({ APP_ENV: 'preview' })).toThrow('ENQUIRY_ENCRYPTION_KEY')
  })

  it('requires explicit production secrets and database configuration', () => {
    expect(() => parseRuntimeEnv({ APP_ENV: 'production', MOCK_SEED_ENABLED: 'false', PREVIEW_ENQUIRY_SINK_ENABLED: 'false' })).toThrow('DATABASE_URL')
  })

  it('checks required production object storage only after core database and secret configuration is present', () => {
    expect(() => parseRuntimeEnv({
      APP_ENV: 'production', DATABASE_URL: 'postgresql://db', PAYLOAD_SECRET: 'long-secret', ENQUIRY_FINGERPRINT_SECRET: 'fingerprint-secret',
      MOCK_SEED_ENABLED: 'false', PREVIEW_ENQUIRY_SINK_ENABLED: 'false',
    })).toThrow('OBJECT_STORAGE_BUCKET')
  })
})
