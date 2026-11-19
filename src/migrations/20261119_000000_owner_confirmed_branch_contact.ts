import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds the owner-confirmed public contact slots to branches: phone, email and
 * localized opening hours, on both the live and the draft-version tables.
 * All columns are nullable, so existing rows remain valid without a backfill.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "branches" ADD COLUMN "phone" varchar;
    ALTER TABLE "branches" ADD COLUMN "email" varchar;
    ALTER TABLE "branches_locales" ADD COLUMN "opening_hours" varchar;
    ALTER TABLE "_branches_v" ADD COLUMN "version_phone" varchar;
    ALTER TABLE "_branches_v" ADD COLUMN "version_email" varchar;
    ALTER TABLE "_branches_v_locales" ADD COLUMN "version_opening_hours" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "_branches_v_locales" DROP COLUMN "version_opening_hours";
    ALTER TABLE "_branches_v" DROP COLUMN "version_email";
    ALTER TABLE "_branches_v" DROP COLUMN "version_phone";
    ALTER TABLE "branches_locales" DROP COLUMN "opening_hours";
    ALTER TABLE "branches" DROP COLUMN "email";
    ALTER TABLE "branches" DROP COLUMN "phone";
  `)
}
