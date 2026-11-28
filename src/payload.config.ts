import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { buildConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { Media } from '@/collections/media'
import { Plans } from '@/collections/plans'
import { Groups } from '@/collections/groups'
import { Auctions } from '@/collections/auctions'
import { Branches } from '@/collections/branches'
import { Faqs } from '@/collections/faqs'
import { LegalDocuments } from '@/collections/legal-documents'
import { Pages } from '@/collections/pages'
import { Users } from '@/collections/users'
import { EnquirySink } from '@/collections/enquiry-sink'
import { Navigation } from '@/globals/navigation'
import { SiteSettings } from '@/globals/site-settings'
import { env } from '@/server/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages, Plans, Groups, Auctions, Branches, Faqs, LegalDocuments, EnquirySink],
  globals: [SiteSettings, Navigation],
  db: postgresAdapter({
    migrationDir: path.resolve(dirname, 'migrations'),
    generateSchemaOutputFile: path.resolve(dirname, 'payload-generated-schema.ts'),
    pool: { connectionString: env.databaseUrl },
    push: false,
  }),
  editor: lexicalEditor(),
  // Always registered so the generated import map keeps the S3 client handler in every
  // environment (D-086); outside production the plugin is disabled and media stays on local disk.
  plugins: [
    s3Storage({
      enabled: env.appEnv === 'production',
      collections: { media: true },
      bucket: env.objectStorage.bucket,
      config: {
        region: env.objectStorage.region,
        ...(env.objectStorage.endpoint ? { endpoint: env.objectStorage.endpoint } : {}),
        forcePathStyle: env.objectStorage.forcePathStyle,
        credentials: { accessKeyId: env.objectStorage.accessKeyId, secretAccessKey: env.objectStorage.secretAccessKey },
      },
    }),
  ],
  localization: {
    locales: [
      { code: 'en', label: 'English' },
      { code: 'ta', label: 'Tamil' },
    ],
    defaultLocale: 'en',
    fallback: false,
  },
  secret: env.payloadSecret,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
