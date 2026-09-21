import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_media_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_media_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_media_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__media_v_version_rights_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__media_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__media_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__media_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__media_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__media_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__media_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_site_settings_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_site_settings_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_site_settings_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_site_settings_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__site_settings_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__site_settings_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__site_settings_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__site_settings_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_navigation_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_navigation_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_navigation_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_navigation_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__navigation_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__navigation_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__navigation_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__navigation_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TABLE "_media_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_rights_status" "enum__media_v_version_rights_status" DEFAULT 'pending',
  	"version_storage_key" varchar,
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__media_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__media_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__media_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__media_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__media_v_version_status" DEFAULT 'draft',
  	"version_url" varchar,
  	"version_thumbnail_u_r_l" varchar,
  	"version_filename" varchar,
  	"version_mime_type" varchar,
  	"version_filesize" numeric,
  	"version_width" numeric,
  	"version_height" numeric,
  	"version_focal_x" numeric,
  	"version_focal_y" numeric,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__media_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_media_v_locales" (
  	"version_alt" varchar,
  	"version_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "media" ALTER COLUMN "stable_key" DROP NOT NULL;
  ALTER TABLE "media" ALTER COLUMN "publication_target" DROP NOT NULL;
  ALTER TABLE "media" ALTER COLUMN "publisher_approval" DROP NOT NULL;
  ALTER TABLE "media" ALTER COLUMN "rights_status" DROP NOT NULL;
  ALTER TABLE "media_locales" ALTER COLUMN "alt" DROP NOT NULL;
  ALTER TABLE "media" ADD COLUMN "verified_at" timestamp(3) with time zone;
  ALTER TABLE "media" ADD COLUMN "verified_by_id" integer;
  ALTER TABLE "media" ADD COLUMN "tamil_review_status" "enum_media_tamil_review_status" DEFAULT 'pending';
  ALTER TABLE "media" ADD COLUMN "legal_review_status" "enum_media_legal_review_status" DEFAULT 'pending';
  ALTER TABLE "media" ADD COLUMN "approval_notes" varchar;
  ALTER TABLE "media" ADD COLUMN "_status" "enum_media_status" DEFAULT 'draft';
  ALTER TABLE "site_settings" ADD COLUMN "is_mock" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "approved_for_preview" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "preview_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "publication_target" "enum_site_settings_publication_target" DEFAULT 'preview';
  ALTER TABLE "site_settings" ADD COLUMN "source_reference" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "owner_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "verified_at" timestamp(3) with time zone;
  ALTER TABLE "site_settings" ADD COLUMN "verified_by_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "expires_at" timestamp(3) with time zone;
  ALTER TABLE "site_settings" ADD COLUMN "tamil_review_status" "enum_site_settings_tamil_review_status" DEFAULT 'pending';
  ALTER TABLE "site_settings" ADD COLUMN "legal_review_status" "enum_site_settings_legal_review_status" DEFAULT 'pending';
  ALTER TABLE "site_settings" ADD COLUMN "publisher_approval" "enum_site_settings_publisher_approval" DEFAULT 'pending';
  ALTER TABLE "site_settings" ADD COLUMN "approval_notes" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_is_mock" boolean DEFAULT true;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_approved_for_preview" boolean DEFAULT false;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_preview_label" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_publication_target" "enum__site_settings_v_version_publication_target" DEFAULT 'preview';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_source_reference" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_owner_id" integer;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_verified_at" timestamp(3) with time zone;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_verified_by_id" integer;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_expires_at" timestamp(3) with time zone;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_tamil_review_status" "enum__site_settings_v_version_tamil_review_status" DEFAULT 'pending';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_legal_review_status" "enum__site_settings_v_version_legal_review_status" DEFAULT 'pending';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_publisher_approval" "enum__site_settings_v_version_publisher_approval" DEFAULT 'pending';
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_approval_notes" varchar;
  ALTER TABLE "navigation" ADD COLUMN "is_mock" boolean DEFAULT true;
  ALTER TABLE "navigation" ADD COLUMN "approved_for_preview" boolean DEFAULT false;
  ALTER TABLE "navigation" ADD COLUMN "preview_label" varchar;
  ALTER TABLE "navigation" ADD COLUMN "publication_target" "enum_navigation_publication_target" DEFAULT 'preview';
  ALTER TABLE "navigation" ADD COLUMN "source_reference" varchar;
  ALTER TABLE "navigation" ADD COLUMN "owner_id" integer;
  ALTER TABLE "navigation" ADD COLUMN "verified_at" timestamp(3) with time zone;
  ALTER TABLE "navigation" ADD COLUMN "verified_by_id" integer;
  ALTER TABLE "navigation" ADD COLUMN "expires_at" timestamp(3) with time zone;
  ALTER TABLE "navigation" ADD COLUMN "tamil_review_status" "enum_navigation_tamil_review_status" DEFAULT 'pending';
  ALTER TABLE "navigation" ADD COLUMN "legal_review_status" "enum_navigation_legal_review_status" DEFAULT 'pending';
  ALTER TABLE "navigation" ADD COLUMN "publisher_approval" "enum_navigation_publisher_approval" DEFAULT 'pending';
  ALTER TABLE "navigation" ADD COLUMN "approval_notes" varchar;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_is_mock" boolean DEFAULT true;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_approved_for_preview" boolean DEFAULT false;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_preview_label" varchar;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_publication_target" "enum__navigation_v_version_publication_target" DEFAULT 'preview';
  ALTER TABLE "_navigation_v" ADD COLUMN "version_source_reference" varchar;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_owner_id" integer;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_verified_at" timestamp(3) with time zone;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_verified_by_id" integer;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_expires_at" timestamp(3) with time zone;
  ALTER TABLE "_navigation_v" ADD COLUMN "version_tamil_review_status" "enum__navigation_v_version_tamil_review_status" DEFAULT 'pending';
  ALTER TABLE "_navigation_v" ADD COLUMN "version_legal_review_status" "enum__navigation_v_version_legal_review_status" DEFAULT 'pending';
  ALTER TABLE "_navigation_v" ADD COLUMN "version_publisher_approval" "enum__navigation_v_version_publisher_approval" DEFAULT 'pending';
  ALTER TABLE "_navigation_v" ADD COLUMN "version_approval_notes" varchar;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v_locales" ADD CONSTRAINT "_media_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_media_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_media_v_parent_idx" ON "_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version_stable_key_idx" ON "_media_v" USING btree ("version_stable_key");
  CREATE INDEX "_media_v_version_version_owner_idx" ON "_media_v" USING btree ("version_owner_id");
  CREATE INDEX "_media_v_version_version_verified_by_idx" ON "_media_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version__status_idx" ON "_media_v" USING btree ("version__status");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_snapshot_idx" ON "_media_v" USING btree ("snapshot");
  CREATE INDEX "_media_v_published_locale_idx" ON "_media_v" USING btree ("published_locale");
  CREATE INDEX "_media_v_latest_idx" ON "_media_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_media_v_locales_locale_parent_id_unique" ON "_media_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "media" ADD CONSTRAINT "media_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation" ADD CONSTRAINT "navigation_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation" ADD CONSTRAINT "navigation_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_navigation_v" ADD CONSTRAINT "_navigation_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_navigation_v" ADD CONSTRAINT "_navigation_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "media_verified_by_idx" ON "media" USING btree ("verified_by_id");
  CREATE INDEX "media__status_idx" ON "media" USING btree ("_status");
  CREATE INDEX "site_settings_owner_idx" ON "site_settings" USING btree ("owner_id");
  CREATE INDEX "site_settings_verified_by_idx" ON "site_settings" USING btree ("verified_by_id");
  CREATE INDEX "_site_settings_v_version_version_owner_idx" ON "_site_settings_v" USING btree ("version_owner_id");
  CREATE INDEX "_site_settings_v_version_version_verified_by_idx" ON "_site_settings_v" USING btree ("version_verified_by_id");
  CREATE INDEX "navigation_owner_idx" ON "navigation" USING btree ("owner_id");
  CREATE INDEX "navigation_verified_by_idx" ON "navigation" USING btree ("verified_by_id");
  CREATE INDEX "_navigation_v_version_version_owner_idx" ON "_navigation_v" USING btree ("version_owner_id");
  CREATE INDEX "_navigation_v_version_version_verified_by_idx" ON "_navigation_v" USING btree ("version_verified_by_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_media_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_media_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_media_v" CASCADE;
  DROP TABLE "_media_v_locales" CASCADE;
  ALTER TABLE "media" DROP CONSTRAINT "media_verified_by_id_users_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_owner_id_users_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_verified_by_id_users_id_fk";
  
  ALTER TABLE "_site_settings_v" DROP CONSTRAINT "_site_settings_v_version_owner_id_users_id_fk";
  
  ALTER TABLE "_site_settings_v" DROP CONSTRAINT "_site_settings_v_version_verified_by_id_users_id_fk";
  
  ALTER TABLE "navigation" DROP CONSTRAINT "navigation_owner_id_users_id_fk";
  
  ALTER TABLE "navigation" DROP CONSTRAINT "navigation_verified_by_id_users_id_fk";
  
  ALTER TABLE "_navigation_v" DROP CONSTRAINT "_navigation_v_version_owner_id_users_id_fk";
  
  ALTER TABLE "_navigation_v" DROP CONSTRAINT "_navigation_v_version_verified_by_id_users_id_fk";
  
  DROP INDEX "media_verified_by_idx";
  DROP INDEX "media__status_idx";
  DROP INDEX "site_settings_owner_idx";
  DROP INDEX "site_settings_verified_by_idx";
  DROP INDEX "_site_settings_v_version_version_owner_idx";
  DROP INDEX "_site_settings_v_version_version_verified_by_idx";
  DROP INDEX "navigation_owner_idx";
  DROP INDEX "navigation_verified_by_idx";
  DROP INDEX "_navigation_v_version_version_owner_idx";
  DROP INDEX "_navigation_v_version_version_verified_by_idx";
  ALTER TABLE "media" ALTER COLUMN "rights_status" SET NOT NULL;
  ALTER TABLE "media" ALTER COLUMN "stable_key" SET NOT NULL;
  ALTER TABLE "media" ALTER COLUMN "publication_target" SET NOT NULL;
  ALTER TABLE "media" ALTER COLUMN "publisher_approval" SET NOT NULL;
  ALTER TABLE "media_locales" ALTER COLUMN "alt" SET NOT NULL;
  ALTER TABLE "media" DROP COLUMN "verified_at";
  ALTER TABLE "media" DROP COLUMN "verified_by_id";
  ALTER TABLE "media" DROP COLUMN "tamil_review_status";
  ALTER TABLE "media" DROP COLUMN "legal_review_status";
  ALTER TABLE "media" DROP COLUMN "approval_notes";
  ALTER TABLE "media" DROP COLUMN "_status";
  ALTER TABLE "site_settings" DROP COLUMN "is_mock";
  ALTER TABLE "site_settings" DROP COLUMN "approved_for_preview";
  ALTER TABLE "site_settings" DROP COLUMN "preview_label";
  ALTER TABLE "site_settings" DROP COLUMN "publication_target";
  ALTER TABLE "site_settings" DROP COLUMN "source_reference";
  ALTER TABLE "site_settings" DROP COLUMN "owner_id";
  ALTER TABLE "site_settings" DROP COLUMN "verified_at";
  ALTER TABLE "site_settings" DROP COLUMN "verified_by_id";
  ALTER TABLE "site_settings" DROP COLUMN "expires_at";
  ALTER TABLE "site_settings" DROP COLUMN "tamil_review_status";
  ALTER TABLE "site_settings" DROP COLUMN "legal_review_status";
  ALTER TABLE "site_settings" DROP COLUMN "publisher_approval";
  ALTER TABLE "site_settings" DROP COLUMN "approval_notes";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_is_mock";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_approved_for_preview";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_preview_label";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_publication_target";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_source_reference";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_owner_id";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_verified_at";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_verified_by_id";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_expires_at";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_tamil_review_status";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_legal_review_status";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_publisher_approval";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_approval_notes";
  ALTER TABLE "navigation" DROP COLUMN "is_mock";
  ALTER TABLE "navigation" DROP COLUMN "approved_for_preview";
  ALTER TABLE "navigation" DROP COLUMN "preview_label";
  ALTER TABLE "navigation" DROP COLUMN "publication_target";
  ALTER TABLE "navigation" DROP COLUMN "source_reference";
  ALTER TABLE "navigation" DROP COLUMN "owner_id";
  ALTER TABLE "navigation" DROP COLUMN "verified_at";
  ALTER TABLE "navigation" DROP COLUMN "verified_by_id";
  ALTER TABLE "navigation" DROP COLUMN "expires_at";
  ALTER TABLE "navigation" DROP COLUMN "tamil_review_status";
  ALTER TABLE "navigation" DROP COLUMN "legal_review_status";
  ALTER TABLE "navigation" DROP COLUMN "publisher_approval";
  ALTER TABLE "navigation" DROP COLUMN "approval_notes";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_is_mock";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_approved_for_preview";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_preview_label";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_publication_target";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_source_reference";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_owner_id";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_verified_at";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_verified_by_id";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_expires_at";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_tamil_review_status";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_legal_review_status";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_publisher_approval";
  ALTER TABLE "_navigation_v" DROP COLUMN "version_approval_notes";
  DROP TYPE "public"."enum_media_tamil_review_status";
  DROP TYPE "public"."enum_media_legal_review_status";
  DROP TYPE "public"."enum_media_status";
  DROP TYPE "public"."enum__media_v_version_rights_status";
  DROP TYPE "public"."enum__media_v_version_publication_target";
  DROP TYPE "public"."enum__media_v_version_tamil_review_status";
  DROP TYPE "public"."enum__media_v_version_legal_review_status";
  DROP TYPE "public"."enum__media_v_version_publisher_approval";
  DROP TYPE "public"."enum__media_v_version_status";
  DROP TYPE "public"."enum__media_v_published_locale";
  DROP TYPE "public"."enum_site_settings_publication_target";
  DROP TYPE "public"."enum_site_settings_tamil_review_status";
  DROP TYPE "public"."enum_site_settings_legal_review_status";
  DROP TYPE "public"."enum_site_settings_publisher_approval";
  DROP TYPE "public"."enum__site_settings_v_version_publication_target";
  DROP TYPE "public"."enum__site_settings_v_version_tamil_review_status";
  DROP TYPE "public"."enum__site_settings_v_version_legal_review_status";
  DROP TYPE "public"."enum__site_settings_v_version_publisher_approval";
  DROP TYPE "public"."enum_navigation_publication_target";
  DROP TYPE "public"."enum_navigation_tamil_review_status";
  DROP TYPE "public"."enum_navigation_legal_review_status";
  DROP TYPE "public"."enum_navigation_publisher_approval";
  DROP TYPE "public"."enum__navigation_v_version_publication_target";
  DROP TYPE "public"."enum__navigation_v_version_tamil_review_status";
  DROP TYPE "public"."enum__navigation_v_version_legal_review_status";
  DROP TYPE "public"."enum__navigation_v_version_publisher_approval";`)
}
