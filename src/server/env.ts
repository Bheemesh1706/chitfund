export type AppEnvironment = 'local' | 'preview' | 'production'

export type ClientIpHeader = 'x-forwarded-for' | 'x-real-ip'

export type RuntimeEnv = {
  appEnv: AppEnvironment
  databaseUrl: string
  payloadSecret: string
  localMediaDir: string
  objectStorage: { bucket: string; region: string; endpoint?: string; forcePathStyle: boolean; accessKeyId: string; secretAccessKey: string }
  mockSeedEnabled: boolean
  /** Enquiry storage in the encrypted Payload collection (D-060). On by default in every environment, including production. */
  enquiryStorageEnabled: boolean
  enquiryFingerprintSecret: string
  enquiryEncryptionKey: string
  enquiryEncryptionKeyId: string
  seedReferenceTime: string
  /** Public origin used for metadataBase, canonical URLs and the sitemap. */
  siteUrl: string
  /** Launch switch (E2). False by default: every page sends noindex and robots.txt disallows everything. Only the exact value `true` enables indexing. */
  siteIndexingEnabled: boolean
  /** Which request header the enquiry rate limit reads the client IP from. Set `x-real-ip` where the edge guarantees that one (Railway). */
  clientIpHeader: ClientIpHeader
}

type EnvSource = Record<string, string | undefined>

const APP_ENVS: readonly AppEnvironment[] = ['local', 'preview', 'production']

function required(value: string | undefined, name: string): string {
  if (!value?.trim()) throw new Error(`${name} is required`)
  return value
}

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback
  if (value === 'true') return true
  if (value === 'false') return false
  throw new Error(`Expected a boolean value, received ${value}`)
}

export const DEFAULT_SITE_URL = 'https://chits.fund'

function siteOrigin(value: string | undefined): string {
  const raw = value?.trim() || DEFAULT_SITE_URL
  let url: URL
  try { url = new URL(raw) } catch { throw new Error('SITE_URL must be an absolute http(s) URL') }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('SITE_URL must be an absolute http(s) URL')
  return url.origin
}

function clientIpHeader(value: string | undefined): ClientIpHeader {
  const header = value?.trim().toLowerCase() || 'x-forwarded-for'
  if (header !== 'x-forwarded-for' && header !== 'x-real-ip') throw new Error('CLIENT_IP_HEADER must be x-forwarded-for or x-real-ip')
  return header
}

export function parseRuntimeEnv(source: EnvSource = process.env): RuntimeEnv {
  const appEnv = (source.APP_ENV ?? 'local') as AppEnvironment
  if (!APP_ENVS.includes(appEnv)) throw new Error('APP_ENV must be local, preview, or production')

  const isProduction = appEnv === 'production'
  const mockSeedEnabled = bool(source.MOCK_SEED_ENABLED, appEnv !== 'production')
  // PREVIEW_ENQUIRY_SINK_ENABLED is the pre-D-060 name; it is honoured only when the new name is unset.
  const enquiryStorageEnabled = bool(source.ENQUIRY_STORAGE_ENABLED ?? source.PREVIEW_ENQUIRY_SINK_ENABLED, true)

  if (isProduction && mockSeedEnabled) throw new Error('MOCK_SEED_ENABLED must be false in production')
  // Fail missing core application configuration before checking the optional
  // production-only media adapter contract.
  const databaseUrl = required(source.DATABASE_URL ?? (isProduction ? undefined : 'postgresql://payload:payload@localhost:5432/chit_fund_website'), 'DATABASE_URL')
  const payloadSecret = required(source.PAYLOAD_SECRET ?? (isProduction ? undefined : 'local-development-secret-change-before-preview'), 'PAYLOAD_SECRET')

  const objectStorage = isProduction
    ? {
        bucket: required(source.OBJECT_STORAGE_BUCKET, 'OBJECT_STORAGE_BUCKET'),
        region: required(source.OBJECT_STORAGE_REGION, 'OBJECT_STORAGE_REGION'),
        ...(source.OBJECT_STORAGE_ENDPOINT?.trim() ? { endpoint: source.OBJECT_STORAGE_ENDPOINT.trim() } : {}),
        forcePathStyle: bool(source.OBJECT_STORAGE_FORCE_PATH_STYLE, false),
        accessKeyId: required(source.OBJECT_STORAGE_ACCESS_KEY_ID, 'OBJECT_STORAGE_ACCESS_KEY_ID'),
        secretAccessKey: required(source.OBJECT_STORAGE_SECRET_ACCESS_KEY, 'OBJECT_STORAGE_SECRET_ACCESS_KEY'),
      }
    : undefined

  // Production now stores enquiries (D-060), so it must never start without the
  // deployment-managed encryption key; the 32-byte check runs on first use.
  if (isProduction && enquiryStorageEnabled && !source.ENQUIRY_ENCRYPTION_KEY?.trim()) throw new Error('ENQUIRY_ENCRYPTION_KEY is required in production when enquiry storage is enabled')

  return {
    appEnv,
    databaseUrl,
    payloadSecret,
    localMediaDir: source.LOCAL_MEDIA_DIR ?? '.local/media',
    // Local and preview never initialize the cloud adapter. Production must provide
    // the complete adapter configuration above before Payload can start.
    objectStorage: objectStorage ?? { bucket: '', region: '', forcePathStyle: false, accessKeyId: '', secretAccessKey: '' },
    mockSeedEnabled,
    enquiryStorageEnabled,
    enquiryFingerprintSecret: required(source.ENQUIRY_FINGERPRINT_SECRET ?? (isProduction ? undefined : 'local-preview-fingerprint-secret-rotate-before-preview'), 'ENQUIRY_FINGERPRINT_SECRET'),
    // Preview deployments must provide a secret from their secret manager. The
    // local fallback exists solely so a fresh checkout can exercise the sink.
    enquiryEncryptionKey: isProduction ? (source.ENQUIRY_ENCRYPTION_KEY ?? '') : required(source.ENQUIRY_ENCRYPTION_KEY ?? (appEnv === 'local' ? 'q9F1WW6JTIia6NSWBNIXjBeOqzai4lCFxYR0dH5l8S4=' : undefined), 'ENQUIRY_ENCRYPTION_KEY'),
    enquiryEncryptionKeyId: source.ENQUIRY_ENCRYPTION_KEY_ID ?? (appEnv === 'local' ? 'local-preview-v1' : isProduction ? 'production-v1' : 'preview-v1'),
    seedReferenceTime: source.SEED_REFERENCE_TIME ?? '2026-09-19T04:30:00.000Z',
    siteUrl: siteOrigin(source.SITE_URL),
    siteIndexingEnabled: source.SITE_INDEXING_ENABLED?.trim() === 'true',
    clientIpHeader: clientIpHeader(source.CLIENT_IP_HEADER),
  }
}

export const env = parseRuntimeEnv()
