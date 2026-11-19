import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/** Adds the nullable public directions link to branches and its draft-version table. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "branches" ADD COLUMN "directions_url" varchar;
    ALTER TABLE "_branches_v" ADD COLUMN "version_directions_url" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "_branches_v" DROP COLUMN "version_directions_url";
    ALTER TABLE "branches" DROP COLUMN "directions_url";
  `)
}
