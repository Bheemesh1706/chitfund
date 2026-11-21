import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * The S3 storage plugin (production only) adds a hidden `_objectKey` field to Media. Migrations were
 * generated without the plugin, so a blank production database lacked the column and every Media query
 * failed (Phase 13 object-storage rehearsal). The field is now declared on the collection in every
 * environment. Nullable, so existing rows need no backfill.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
    ALTER TABLE "_media_v" ADD COLUMN IF NOT EXISTS "version__objectkey" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "_media_v" DROP COLUMN IF EXISTS "version__objectkey";
    ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  `)
}
