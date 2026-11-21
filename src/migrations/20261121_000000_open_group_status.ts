import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/** Adds the nullable open-group enrollment status and start month to groups and their draft-version table (D-059). */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TYPE "public"."enum_groups_enrollment_status" AS ENUM('seats_available', 'full');
    CREATE TYPE "public"."enum__groups_v_version_enrollment_status" AS ENUM('seats_available', 'full');
    ALTER TABLE "groups" ADD COLUMN "enrollment_status" "enum_groups_enrollment_status";
    ALTER TABLE "groups" ADD COLUMN "starts_on" timestamp(3) with time zone;
    ALTER TABLE "_groups_v" ADD COLUMN "version_enrollment_status" "enum__groups_v_version_enrollment_status";
    ALTER TABLE "_groups_v" ADD COLUMN "version_starts_on" timestamp(3) with time zone;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "_groups_v" DROP COLUMN "version_starts_on";
    ALTER TABLE "_groups_v" DROP COLUMN "version_enrollment_status";
    ALTER TABLE "groups" DROP COLUMN "starts_on";
    ALTER TABLE "groups" DROP COLUMN "enrollment_status";
    DROP TYPE "public"."enum__groups_v_version_enrollment_status";
    DROP TYPE "public"."enum_groups_enrollment_status";
  `)
}
