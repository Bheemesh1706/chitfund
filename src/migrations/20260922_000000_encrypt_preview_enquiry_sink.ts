import { MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * The former preview sink persisted submitted fields in ordinary columns.
 * Because the sink is deliberately preview-only and carries no retention
 * promise, legacy plaintext is removed rather than copied without a key.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "enquiry_sink" ADD COLUMN "encrypted_payload" varchar;
    ALTER TABLE "enquiry_sink" ADD COLUMN "encryption_key_id" varchar;
    DELETE FROM "enquiry_sink";
    ALTER TABLE "enquiry_sink" ALTER COLUMN "encrypted_payload" SET NOT NULL;
    ALTER TABLE "enquiry_sink" ALTER COLUMN "encryption_key_id" SET NOT NULL;
    ALTER TABLE "enquiry_sink" DROP COLUMN "name";
    ALTER TABLE "enquiry_sink" DROP COLUMN "contact_preference";
    ALTER TABLE "enquiry_sink" DROP COLUMN "contact_number";
    ALTER TABLE "enquiry_sink" DROP COLUMN "preferred_language";
    ALTER TABLE "enquiry_sink" DROP COLUMN "purpose";
    ALTER TABLE "enquiry_sink" DROP COLUMN "budget";
    ALTER TABLE "enquiry_sink" DROP COLUMN "locality";
    ALTER TABLE "enquiry_sink" DROP COLUMN "message";
    ALTER TABLE "enquiry_sink" DROP COLUMN "consent_version";
  `)
}

export async function down(): Promise<void> {
  // Rolling back would recreate the plaintext storage shape. Refuse rather
  // than silently weaken the at-rest boundary or discard ciphertext.
  throw new Error('The encrypted preview enquiry sink migration cannot be safely rolled back')
}
