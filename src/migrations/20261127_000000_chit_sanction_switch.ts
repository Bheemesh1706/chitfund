import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/** Adds the owner-controlled `chitSanctionGranted` switch (default off) to site settings and its draft-version table (D-081). */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "site_settings" ADD COLUMN "chit_sanction_granted" boolean DEFAULT false;
    ALTER TABLE "_site_settings_v" ADD COLUMN "version_chit_sanction_granted" boolean DEFAULT false;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "_site_settings_v" DROP COLUMN "version_chit_sanction_granted";
    ALTER TABLE "site_settings" DROP COLUMN "chit_sanction_granted";
  `)
}
