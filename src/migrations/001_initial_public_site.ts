import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('administrator', 'content_editor', 'auction_editor', 'reviewer_publisher', 'legal_reviewer');
  CREATE TYPE "public"."enum_media_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_media_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_media_rights_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_pages_slug" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum_pages_content_classification" AS ENUM('education', 'trust', 'regulatory');
  CREATE TYPE "public"."enum_pages_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_pages_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_pages_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_pages_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_slug" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum__pages_v_version_content_classification" AS ENUM('education', 'trust', 'regulatory');
  CREATE TYPE "public"."enum__pages_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__pages_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__pages_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__pages_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_plans_goal" AS ENUM('monthly-savings', 'planned-expense', 'general');
  CREATE TYPE "public"."enum_plans_comfort" AS ENUM('starting', 'regular', 'flexible');
  CREATE TYPE "public"."enum_plans_sample_status" AS ENUM('sample', 'pending');
  CREATE TYPE "public"."enum_plans_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_plans_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_plans_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_plans_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_plans_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__plans_v_version_goal" AS ENUM('monthly-savings', 'planned-expense', 'general');
  CREATE TYPE "public"."enum__plans_v_version_comfort" AS ENUM('starting', 'regular', 'flexible');
  CREATE TYPE "public"."enum__plans_v_version_sample_status" AS ENUM('sample', 'pending');
  CREATE TYPE "public"."enum__plans_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__plans_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__plans_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__plans_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__plans_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__plans_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_groups_public_status" AS ENUM('sample', 'pending');
  CREATE TYPE "public"."enum_groups_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_groups_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_groups_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_groups_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_groups_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__groups_v_version_public_status" AS ENUM('sample', 'pending');
  CREATE TYPE "public"."enum__groups_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__groups_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__groups_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__groups_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__groups_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__groups_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_auctions_auction_status" AS ENUM('scheduled', 'in_progress', 'completed', 'postponed', 'cancelled');
  CREATE TYPE "public"."enum_auctions_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_auctions_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_auctions_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_auctions_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_auctions_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__auctions_v_version_auction_status" AS ENUM('scheduled', 'in_progress', 'completed', 'postponed', 'cancelled');
  CREATE TYPE "public"."enum__auctions_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__auctions_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__auctions_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__auctions_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__auctions_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__auctions_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_branches_directions_status" AS ENUM('pending', 'available');
  CREATE TYPE "public"."enum_branches_contact_status" AS ENUM('pending', 'verified');
  CREATE TYPE "public"."enum_branches_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_branches_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_branches_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_branches_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_branches_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__branches_v_version_directions_status" AS ENUM('pending', 'available');
  CREATE TYPE "public"."enum__branches_v_version_contact_status" AS ENUM('pending', 'verified');
  CREATE TYPE "public"."enum__branches_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__branches_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__branches_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__branches_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__branches_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__branches_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_faqs_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_faqs_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_faqs_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_faqs_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_faqs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__faqs_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__faqs_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__faqs_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__faqs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_legal_documents_kind" AS ENUM('privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures');
  CREATE TYPE "public"."enum_legal_documents_document_status" AS ENUM('pending', 'approved-preview', 'published');
  CREATE TYPE "public"."enum_legal_documents_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum_legal_documents_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_legal_documents_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_legal_documents_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum_legal_documents_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__legal_documents_v_version_kind" AS ENUM('privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures');
  CREATE TYPE "public"."enum__legal_documents_v_version_document_status" AS ENUM('pending', 'approved-preview', 'published');
  CREATE TYPE "public"."enum__legal_documents_v_version_publication_target" AS ENUM('preview', 'production');
  CREATE TYPE "public"."enum__legal_documents_v_version_tamil_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__legal_documents_v_version_legal_review_status" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__legal_documents_v_version_publisher_approval" AS ENUM('pending', 'approved');
  CREATE TYPE "public"."enum__legal_documents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__legal_documents_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_site_settings_default_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_site_settings_verified_contact_status" AS ENUM('pending', 'verified');
  CREATE TYPE "public"."enum_site_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_settings_v_version_default_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum__site_settings_v_version_verified_contact_status" AS ENUM('pending', 'verified');
  CREATE TYPE "public"."enum__site_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_settings_v_published_locale" AS ENUM('en', 'ta');
  CREATE TYPE "public"."enum_navigation_primary_items_route_key" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum_navigation_help_items_route_key" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum_navigation_footer_items_route_key" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum_navigation_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_version_primary_items_route_key" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum__navigation_v_version_help_items_route_key" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum__navigation_v_version_footer_items_route_key" AS ENUM('home', 'about', 'how-chits-work', 'plans', 'why-us', 'auctions', 'auctions-current', 'auctions-upcoming', 'branch', 'faqs', 'contact', 'legal-privacy', 'legal-terms', 'legal-grievance', 'legal-accessibility', 'legal-regulatory-disclosures');
  CREATE TYPE "public"."enum__navigation_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_published_locale" AS ENUM('en', 'ta');
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"mfa_configured" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stable_key" varchar NOT NULL,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_media_publication_target" DEFAULT 'preview' NOT NULL,
  	"source_reference" varchar,
  	"owner_id" integer,
  	"publisher_approval" "enum_media_publisher_approval" DEFAULT 'pending' NOT NULL,
  	"expires_at" timestamp(3) with time zone,
  	"rights_status" "enum_media_rights_status" DEFAULT 'pending' NOT NULL,
  	"storage_key" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" "enum_pages_slug",
  	"content_classification" "enum_pages_content_classification",
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_pages_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_pages_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_pages_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_pages_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"description" varchar,
  	"blocks" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" "enum__pages_v_version_slug",
  	"version_content_classification" "enum__pages_v_version_content_classification",
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__pages_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__pages_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__pages_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__pages_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_blocks" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "plans" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"goal" "enum_plans_goal",
  	"comfort" "enum_plans_comfort",
  	"sample_status" "enum_plans_sample_status" DEFAULT 'sample',
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_plans_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_plans_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_plans_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_plans_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_plans_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "plans_locales" (
  	"name" varchar,
  	"summary" varchar,
  	"frequency" varchar,
  	"duration" varchar,
  	"group_size" varchar,
  	"auction_method" varchar,
  	"commission_charges" varchar,
  	"security_eligibility" varchar,
  	"late_payment_implications" varchar,
  	"agreement_particulars" varchar,
  	"enquiry_context" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_plans_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_goal" "enum__plans_v_version_goal",
  	"version_comfort" "enum__plans_v_version_comfort",
  	"version_sample_status" "enum__plans_v_version_sample_status" DEFAULT 'sample',
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__plans_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__plans_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__plans_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__plans_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__plans_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__plans_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_plans_v_locales" (
  	"version_name" varchar,
  	"version_summary" varchar,
  	"version_frequency" varchar,
  	"version_duration" varchar,
  	"version_group_size" varchar,
  	"version_auction_method" varchar,
  	"version_commission_charges" varchar,
  	"version_security_eligibility" varchar,
  	"version_late_payment_implications" varchar,
  	"version_agreement_particulars" varchar,
  	"version_enquiry_context" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "groups" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"public_reference" varchar,
  	"plan_id" integer,
  	"public_status" "enum_groups_public_status",
  	"display_attributes" jsonb,
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_groups_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_groups_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_groups_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_groups_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_groups_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_groups_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_public_reference" varchar,
  	"version_plan_id" integer,
  	"version_public_status" "enum__groups_v_version_public_status",
  	"version_display_attributes" jsonb,
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__groups_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__groups_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__groups_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__groups_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__groups_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__groups_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "auctions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"group_id" integer,
  	"scheduled_at" timestamp(3) with time zone,
  	"auction_status" "enum_auctions_auction_status",
  	"branch_id" integer,
  	"last_updated_at" timestamp(3) with time zone,
  	"original_scheduled_at" timestamp(3) with time zone,
  	"freshness_threshold_minutes" numeric DEFAULT 60,
  	"verified_contact_available" boolean DEFAULT false,
  	"publicly_visible_until" timestamp(3) with time zone,
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_auctions_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_auctions_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_auctions_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_auctions_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_auctions_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "auctions_locales" (
  	"public_venue_label" varchar,
  	"correction_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_auctions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_group_id" integer,
  	"version_scheduled_at" timestamp(3) with time zone,
  	"version_auction_status" "enum__auctions_v_version_auction_status",
  	"version_branch_id" integer,
  	"version_last_updated_at" timestamp(3) with time zone,
  	"version_original_scheduled_at" timestamp(3) with time zone,
  	"version_freshness_threshold_minutes" numeric DEFAULT 60,
  	"version_verified_contact_available" boolean DEFAULT false,
  	"version_publicly_visible_until" timestamp(3) with time zone,
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__auctions_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__auctions_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__auctions_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__auctions_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__auctions_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__auctions_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_auctions_v_locales" (
  	"version_public_venue_label" varchar,
  	"version_correction_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "branches_address_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar
  );
  
  CREATE TABLE "branches" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"directions_status" "enum_branches_directions_status",
  	"contact_status" "enum_branches_contact_status",
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_branches_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_branches_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_branches_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_branches_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_branches_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "branches_locales" (
  	"name" varchar,
  	"locality" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_branches_v_version_address_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_branches_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_directions_status" "enum__branches_v_version_directions_status",
  	"version_contact_status" "enum__branches_v_version_contact_status",
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__branches_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__branches_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__branches_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__branches_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__branches_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__branches_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_branches_v_locales" (
  	"version_name" varchar,
  	"version_locality" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sort_order" numeric DEFAULT 0,
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_faqs_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_faqs_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_faqs_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_faqs_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_faqs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "faqs_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"category" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_faqs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__faqs_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__faqs_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__faqs_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__faqs_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__faqs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__faqs_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_faqs_v_locales" (
  	"version_question" varchar,
  	"version_answer" varchar,
  	"version_category" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "legal_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_legal_documents_kind",
  	"document_status" "enum_legal_documents_document_status" DEFAULT 'pending',
  	"reviewed_at" timestamp(3) with time zone,
  	"stable_key" varchar,
  	"is_mock" boolean DEFAULT true,
  	"approved_for_preview" boolean DEFAULT false,
  	"preview_label" varchar,
  	"publication_target" "enum_legal_documents_publication_target" DEFAULT 'preview',
  	"source_reference" varchar,
  	"owner_id" integer,
  	"verified_at" timestamp(3) with time zone,
  	"verified_by_id" integer,
  	"expires_at" timestamp(3) with time zone,
  	"tamil_review_status" "enum_legal_documents_tamil_review_status" DEFAULT 'pending',
  	"legal_review_status" "enum_legal_documents_legal_review_status" DEFAULT 'pending',
  	"publisher_approval" "enum_legal_documents_publisher_approval" DEFAULT 'pending',
  	"approval_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_legal_documents_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "legal_documents_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_legal_documents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_kind" "enum__legal_documents_v_version_kind",
  	"version_document_status" "enum__legal_documents_v_version_document_status" DEFAULT 'pending',
  	"version_reviewed_at" timestamp(3) with time zone,
  	"version_stable_key" varchar,
  	"version_is_mock" boolean DEFAULT true,
  	"version_approved_for_preview" boolean DEFAULT false,
  	"version_preview_label" varchar,
  	"version_publication_target" "enum__legal_documents_v_version_publication_target" DEFAULT 'preview',
  	"version_source_reference" varchar,
  	"version_owner_id" integer,
  	"version_verified_at" timestamp(3) with time zone,
  	"version_verified_by_id" integer,
  	"version_expires_at" timestamp(3) with time zone,
  	"version_tamil_review_status" "enum__legal_documents_v_version_tamil_review_status" DEFAULT 'pending',
  	"version_legal_review_status" "enum__legal_documents_v_version_legal_review_status" DEFAULT 'pending',
  	"version_publisher_approval" "enum__legal_documents_v_version_publisher_approval" DEFAULT 'pending',
  	"version_approval_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__legal_documents_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__legal_documents_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_legal_documents_v_locales" (
  	"version_title" varchar,
  	"version_body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "enquiry_sink" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"contact_preference" varchar NOT NULL,
  	"contact_number" varchar NOT NULL,
  	"preferred_language" varchar NOT NULL,
  	"purpose" varchar NOT NULL,
  	"budget" varchar,
  	"locality" varchar,
  	"message" varchar,
  	"plan_stable_key" varchar,
  	"consent_at" timestamp(3) with time zone NOT NULL,
  	"consent_version" varchar NOT NULL,
  	"mode" varchar DEFAULT 'preview' NOT NULL,
  	"spam_disposition" varchar DEFAULT 'accepted' NOT NULL,
  	"request_fingerprint" varchar NOT NULL,
  	"idempotency_key" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"pages_id" integer,
  	"plans_id" integer,
  	"groups_id" integer,
  	"auctions_id" integer,
  	"branches_id" integer,
  	"faqs_id" integer,
  	"legal_documents_id" integer,
  	"enquiry_sink_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"default_locale" "enum_site_settings_default_locale" DEFAULT 'en',
  	"timezone" varchar DEFAULT 'Asia/Kolkata',
  	"preview_mode" boolean DEFAULT true,
  	"verified_contact_status" "enum_site_settings_verified_contact_status" DEFAULT 'pending',
  	"_status" "enum_site_settings_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"business_display_name" varchar,
  	"demo_banner" varchar,
  	"seo_defaults_title_suffix" varchar,
  	"seo_defaults_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_default_locale" "enum__site_settings_v_version_default_locale" DEFAULT 'en',
  	"version_timezone" varchar DEFAULT 'Asia/Kolkata',
  	"version_preview_mode" boolean DEFAULT true,
  	"version_verified_contact_status" "enum__site_settings_v_version_verified_contact_status" DEFAULT 'pending',
  	"version__status" "enum__site_settings_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__site_settings_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_site_settings_v_locales" (
  	"version_business_display_name" varchar,
  	"version_demo_banner" varchar,
  	"version_seo_defaults_title_suffix" varchar,
  	"version_seo_defaults_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation_primary_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"route_key" "enum_navigation_primary_items_route_key"
  );
  
  CREATE TABLE "navigation_primary_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_help_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"route_key" "enum_navigation_help_items_route_key"
  );
  
  CREATE TABLE "navigation_help_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"route_key" "enum_navigation_footer_items_route_key"
  );
  
  CREATE TABLE "navigation_footer_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_navigation_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_navigation_v_version_primary_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"route_key" "enum__navigation_v_version_primary_items_route_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_primary_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_help_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"route_key" "enum__navigation_v_version_help_items_route_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_help_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v_version_footer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"route_key" "enum__navigation_v_version_footer_items_route_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_footer_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__navigation_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__navigation_v_published_locale",
  	"latest" boolean
  );
  
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "plans" ADD CONSTRAINT "plans_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "plans" ADD CONSTRAINT "plans_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "plans_locales" ADD CONSTRAINT "plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_plans_v" ADD CONSTRAINT "_plans_v_parent_id_plans_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."plans"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_plans_v" ADD CONSTRAINT "_plans_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_plans_v" ADD CONSTRAINT "_plans_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_plans_v_locales" ADD CONSTRAINT "_plans_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "groups" ADD CONSTRAINT "groups_plan_id_plans_id_fk" FOREIGN KEY ("plan_id") REFERENCES "public"."plans"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "groups" ADD CONSTRAINT "groups_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "groups" ADD CONSTRAINT "groups_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_groups_v" ADD CONSTRAINT "_groups_v_parent_id_groups_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_groups_v" ADD CONSTRAINT "_groups_v_version_plan_id_plans_id_fk" FOREIGN KEY ("version_plan_id") REFERENCES "public"."plans"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_groups_v" ADD CONSTRAINT "_groups_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_groups_v" ADD CONSTRAINT "_groups_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "auctions" ADD CONSTRAINT "auctions_group_id_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "auctions" ADD CONSTRAINT "auctions_branch_id_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."branches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "auctions" ADD CONSTRAINT "auctions_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "auctions" ADD CONSTRAINT "auctions_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "auctions_locales" ADD CONSTRAINT "auctions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_auctions_v" ADD CONSTRAINT "_auctions_v_parent_id_auctions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."auctions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_auctions_v" ADD CONSTRAINT "_auctions_v_version_group_id_groups_id_fk" FOREIGN KEY ("version_group_id") REFERENCES "public"."groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_auctions_v" ADD CONSTRAINT "_auctions_v_version_branch_id_branches_id_fk" FOREIGN KEY ("version_branch_id") REFERENCES "public"."branches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_auctions_v" ADD CONSTRAINT "_auctions_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_auctions_v" ADD CONSTRAINT "_auctions_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_auctions_v_locales" ADD CONSTRAINT "_auctions_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_auctions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "branches_address_lines" ADD CONSTRAINT "branches_address_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."branches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "branches" ADD CONSTRAINT "branches_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "branches" ADD CONSTRAINT "branches_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "branches_locales" ADD CONSTRAINT "branches_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."branches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_branches_v_version_address_lines" ADD CONSTRAINT "_branches_v_version_address_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_branches_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_branches_v" ADD CONSTRAINT "_branches_v_parent_id_branches_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."branches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_branches_v" ADD CONSTRAINT "_branches_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_branches_v" ADD CONSTRAINT "_branches_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_branches_v_locales" ADD CONSTRAINT "_branches_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_branches_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs" ADD CONSTRAINT "faqs_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faqs" ADD CONSTRAINT "faqs_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_parent_id_faqs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v_locales" ADD CONSTRAINT "_faqs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_documents" ADD CONSTRAINT "legal_documents_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_documents" ADD CONSTRAINT "legal_documents_verified_by_id_users_id_fk" FOREIGN KEY ("verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_documents_locales" ADD CONSTRAINT "legal_documents_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_documents_v" ADD CONSTRAINT "_legal_documents_v_parent_id_legal_documents_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."legal_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_legal_documents_v" ADD CONSTRAINT "_legal_documents_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_legal_documents_v" ADD CONSTRAINT "_legal_documents_v_version_verified_by_id_users_id_fk" FOREIGN KEY ("version_verified_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_legal_documents_v_locales" ADD CONSTRAINT "_legal_documents_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_plans_fk" FOREIGN KEY ("plans_id") REFERENCES "public"."plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_groups_fk" FOREIGN KEY ("groups_id") REFERENCES "public"."groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_auctions_fk" FOREIGN KEY ("auctions_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_branches_fk" FOREIGN KEY ("branches_id") REFERENCES "public"."branches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_legal_documents_fk" FOREIGN KEY ("legal_documents_id") REFERENCES "public"."legal_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiry_sink_fk" FOREIGN KEY ("enquiry_sink_id") REFERENCES "public"."enquiry_sink"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_locales" ADD CONSTRAINT "_site_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_primary_items" ADD CONSTRAINT "navigation_primary_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_primary_items_locales" ADD CONSTRAINT "navigation_primary_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_primary_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_help_items" ADD CONSTRAINT "navigation_help_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_help_items_locales" ADD CONSTRAINT "navigation_help_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_help_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_items" ADD CONSTRAINT "navigation_footer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_items_locales" ADD CONSTRAINT "navigation_footer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_primary_items" ADD CONSTRAINT "_navigation_v_version_primary_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_primary_items_locales" ADD CONSTRAINT "_navigation_v_version_primary_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_primary_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_help_items" ADD CONSTRAINT "_navigation_v_version_help_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_help_items_locales" ADD CONSTRAINT "_navigation_v_version_help_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_help_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_items" ADD CONSTRAINT "_navigation_v_version_footer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_items_locales" ADD CONSTRAINT "_navigation_v_version_footer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v_version_footer_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "media_stable_key_idx" ON "media" USING btree ("stable_key");
  CREATE INDEX "media_owner_idx" ON "media" USING btree ("owner_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE UNIQUE INDEX "pages_stable_key_idx" ON "pages" USING btree ("stable_key");
  CREATE INDEX "pages_owner_idx" ON "pages" USING btree ("owner_id");
  CREATE INDEX "pages_verified_by_idx" ON "pages" USING btree ("verified_by_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_stable_key_idx" ON "_pages_v" USING btree ("version_stable_key");
  CREATE INDEX "_pages_v_version_version_owner_idx" ON "_pages_v" USING btree ("version_owner_id");
  CREATE INDEX "_pages_v_version_version_verified_by_idx" ON "_pages_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "plans_stable_key_idx" ON "plans" USING btree ("stable_key");
  CREATE INDEX "plans_owner_idx" ON "plans" USING btree ("owner_id");
  CREATE INDEX "plans_verified_by_idx" ON "plans" USING btree ("verified_by_id");
  CREATE INDEX "plans_updated_at_idx" ON "plans" USING btree ("updated_at");
  CREATE INDEX "plans_created_at_idx" ON "plans" USING btree ("created_at");
  CREATE INDEX "plans__status_idx" ON "plans" USING btree ("_status");
  CREATE UNIQUE INDEX "plans_locales_locale_parent_id_unique" ON "plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_plans_v_parent_idx" ON "_plans_v" USING btree ("parent_id");
  CREATE INDEX "_plans_v_version_version_stable_key_idx" ON "_plans_v" USING btree ("version_stable_key");
  CREATE INDEX "_plans_v_version_version_owner_idx" ON "_plans_v" USING btree ("version_owner_id");
  CREATE INDEX "_plans_v_version_version_verified_by_idx" ON "_plans_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_plans_v_version_version_updated_at_idx" ON "_plans_v" USING btree ("version_updated_at");
  CREATE INDEX "_plans_v_version_version_created_at_idx" ON "_plans_v" USING btree ("version_created_at");
  CREATE INDEX "_plans_v_version_version__status_idx" ON "_plans_v" USING btree ("version__status");
  CREATE INDEX "_plans_v_created_at_idx" ON "_plans_v" USING btree ("created_at");
  CREATE INDEX "_plans_v_updated_at_idx" ON "_plans_v" USING btree ("updated_at");
  CREATE INDEX "_plans_v_snapshot_idx" ON "_plans_v" USING btree ("snapshot");
  CREATE INDEX "_plans_v_published_locale_idx" ON "_plans_v" USING btree ("published_locale");
  CREATE INDEX "_plans_v_latest_idx" ON "_plans_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_plans_v_locales_locale_parent_id_unique" ON "_plans_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "groups_public_reference_idx" ON "groups" USING btree ("public_reference");
  CREATE INDEX "groups_plan_idx" ON "groups" USING btree ("plan_id");
  CREATE UNIQUE INDEX "groups_stable_key_idx" ON "groups" USING btree ("stable_key");
  CREATE INDEX "groups_owner_idx" ON "groups" USING btree ("owner_id");
  CREATE INDEX "groups_verified_by_idx" ON "groups" USING btree ("verified_by_id");
  CREATE INDEX "groups_updated_at_idx" ON "groups" USING btree ("updated_at");
  CREATE INDEX "groups_created_at_idx" ON "groups" USING btree ("created_at");
  CREATE INDEX "groups__status_idx" ON "groups" USING btree ("_status");
  CREATE INDEX "_groups_v_parent_idx" ON "_groups_v" USING btree ("parent_id");
  CREATE INDEX "_groups_v_version_version_public_reference_idx" ON "_groups_v" USING btree ("version_public_reference");
  CREATE INDEX "_groups_v_version_version_plan_idx" ON "_groups_v" USING btree ("version_plan_id");
  CREATE INDEX "_groups_v_version_version_stable_key_idx" ON "_groups_v" USING btree ("version_stable_key");
  CREATE INDEX "_groups_v_version_version_owner_idx" ON "_groups_v" USING btree ("version_owner_id");
  CREATE INDEX "_groups_v_version_version_verified_by_idx" ON "_groups_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_groups_v_version_version_updated_at_idx" ON "_groups_v" USING btree ("version_updated_at");
  CREATE INDEX "_groups_v_version_version_created_at_idx" ON "_groups_v" USING btree ("version_created_at");
  CREATE INDEX "_groups_v_version_version__status_idx" ON "_groups_v" USING btree ("version__status");
  CREATE INDEX "_groups_v_created_at_idx" ON "_groups_v" USING btree ("created_at");
  CREATE INDEX "_groups_v_updated_at_idx" ON "_groups_v" USING btree ("updated_at");
  CREATE INDEX "_groups_v_snapshot_idx" ON "_groups_v" USING btree ("snapshot");
  CREATE INDEX "_groups_v_published_locale_idx" ON "_groups_v" USING btree ("published_locale");
  CREATE INDEX "_groups_v_latest_idx" ON "_groups_v" USING btree ("latest");
  CREATE INDEX "auctions_group_idx" ON "auctions" USING btree ("group_id");
  CREATE INDEX "auctions_scheduled_at_idx" ON "auctions" USING btree ("scheduled_at");
  CREATE INDEX "auctions_branch_idx" ON "auctions" USING btree ("branch_id");
  CREATE UNIQUE INDEX "auctions_stable_key_idx" ON "auctions" USING btree ("stable_key");
  CREATE INDEX "auctions_owner_idx" ON "auctions" USING btree ("owner_id");
  CREATE INDEX "auctions_verified_by_idx" ON "auctions" USING btree ("verified_by_id");
  CREATE INDEX "auctions_updated_at_idx" ON "auctions" USING btree ("updated_at");
  CREATE INDEX "auctions_created_at_idx" ON "auctions" USING btree ("created_at");
  CREATE INDEX "auctions__status_idx" ON "auctions" USING btree ("_status");
  CREATE UNIQUE INDEX "auctions_locales_locale_parent_id_unique" ON "auctions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_auctions_v_parent_idx" ON "_auctions_v" USING btree ("parent_id");
  CREATE INDEX "_auctions_v_version_version_group_idx" ON "_auctions_v" USING btree ("version_group_id");
  CREATE INDEX "_auctions_v_version_version_scheduled_at_idx" ON "_auctions_v" USING btree ("version_scheduled_at");
  CREATE INDEX "_auctions_v_version_version_branch_idx" ON "_auctions_v" USING btree ("version_branch_id");
  CREATE INDEX "_auctions_v_version_version_stable_key_idx" ON "_auctions_v" USING btree ("version_stable_key");
  CREATE INDEX "_auctions_v_version_version_owner_idx" ON "_auctions_v" USING btree ("version_owner_id");
  CREATE INDEX "_auctions_v_version_version_verified_by_idx" ON "_auctions_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_auctions_v_version_version_updated_at_idx" ON "_auctions_v" USING btree ("version_updated_at");
  CREATE INDEX "_auctions_v_version_version_created_at_idx" ON "_auctions_v" USING btree ("version_created_at");
  CREATE INDEX "_auctions_v_version_version__status_idx" ON "_auctions_v" USING btree ("version__status");
  CREATE INDEX "_auctions_v_created_at_idx" ON "_auctions_v" USING btree ("created_at");
  CREATE INDEX "_auctions_v_updated_at_idx" ON "_auctions_v" USING btree ("updated_at");
  CREATE INDEX "_auctions_v_snapshot_idx" ON "_auctions_v" USING btree ("snapshot");
  CREATE INDEX "_auctions_v_published_locale_idx" ON "_auctions_v" USING btree ("published_locale");
  CREATE INDEX "_auctions_v_latest_idx" ON "_auctions_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_auctions_v_locales_locale_parent_id_unique" ON "_auctions_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "branches_address_lines_order_idx" ON "branches_address_lines" USING btree ("_order");
  CREATE INDEX "branches_address_lines_parent_id_idx" ON "branches_address_lines" USING btree ("_parent_id");
  CREATE INDEX "branches_address_lines_locale_idx" ON "branches_address_lines" USING btree ("_locale");
  CREATE UNIQUE INDEX "branches_stable_key_idx" ON "branches" USING btree ("stable_key");
  CREATE INDEX "branches_owner_idx" ON "branches" USING btree ("owner_id");
  CREATE INDEX "branches_verified_by_idx" ON "branches" USING btree ("verified_by_id");
  CREATE INDEX "branches_updated_at_idx" ON "branches" USING btree ("updated_at");
  CREATE INDEX "branches_created_at_idx" ON "branches" USING btree ("created_at");
  CREATE INDEX "branches__status_idx" ON "branches" USING btree ("_status");
  CREATE UNIQUE INDEX "branches_locales_locale_parent_id_unique" ON "branches_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_branches_v_version_address_lines_order_idx" ON "_branches_v_version_address_lines" USING btree ("_order");
  CREATE INDEX "_branches_v_version_address_lines_parent_id_idx" ON "_branches_v_version_address_lines" USING btree ("_parent_id");
  CREATE INDEX "_branches_v_version_address_lines_locale_idx" ON "_branches_v_version_address_lines" USING btree ("_locale");
  CREATE INDEX "_branches_v_parent_idx" ON "_branches_v" USING btree ("parent_id");
  CREATE INDEX "_branches_v_version_version_stable_key_idx" ON "_branches_v" USING btree ("version_stable_key");
  CREATE INDEX "_branches_v_version_version_owner_idx" ON "_branches_v" USING btree ("version_owner_id");
  CREATE INDEX "_branches_v_version_version_verified_by_idx" ON "_branches_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_branches_v_version_version_updated_at_idx" ON "_branches_v" USING btree ("version_updated_at");
  CREATE INDEX "_branches_v_version_version_created_at_idx" ON "_branches_v" USING btree ("version_created_at");
  CREATE INDEX "_branches_v_version_version__status_idx" ON "_branches_v" USING btree ("version__status");
  CREATE INDEX "_branches_v_created_at_idx" ON "_branches_v" USING btree ("created_at");
  CREATE INDEX "_branches_v_updated_at_idx" ON "_branches_v" USING btree ("updated_at");
  CREATE INDEX "_branches_v_snapshot_idx" ON "_branches_v" USING btree ("snapshot");
  CREATE INDEX "_branches_v_published_locale_idx" ON "_branches_v" USING btree ("published_locale");
  CREATE INDEX "_branches_v_latest_idx" ON "_branches_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_branches_v_locales_locale_parent_id_unique" ON "_branches_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "faqs_stable_key_idx" ON "faqs" USING btree ("stable_key");
  CREATE INDEX "faqs_owner_idx" ON "faqs" USING btree ("owner_id");
  CREATE INDEX "faqs_verified_by_idx" ON "faqs" USING btree ("verified_by_id");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "faqs__status_idx" ON "faqs" USING btree ("_status");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_faqs_v_parent_idx" ON "_faqs_v" USING btree ("parent_id");
  CREATE INDEX "_faqs_v_version_version_stable_key_idx" ON "_faqs_v" USING btree ("version_stable_key");
  CREATE INDEX "_faqs_v_version_version_owner_idx" ON "_faqs_v" USING btree ("version_owner_id");
  CREATE INDEX "_faqs_v_version_version_verified_by_idx" ON "_faqs_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_faqs_v_version_version_updated_at_idx" ON "_faqs_v" USING btree ("version_updated_at");
  CREATE INDEX "_faqs_v_version_version_created_at_idx" ON "_faqs_v" USING btree ("version_created_at");
  CREATE INDEX "_faqs_v_version_version__status_idx" ON "_faqs_v" USING btree ("version__status");
  CREATE INDEX "_faqs_v_created_at_idx" ON "_faqs_v" USING btree ("created_at");
  CREATE INDEX "_faqs_v_updated_at_idx" ON "_faqs_v" USING btree ("updated_at");
  CREATE INDEX "_faqs_v_snapshot_idx" ON "_faqs_v" USING btree ("snapshot");
  CREATE INDEX "_faqs_v_published_locale_idx" ON "_faqs_v" USING btree ("published_locale");
  CREATE INDEX "_faqs_v_latest_idx" ON "_faqs_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_faqs_v_locales_locale_parent_id_unique" ON "_faqs_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "legal_documents_kind_idx" ON "legal_documents" USING btree ("kind");
  CREATE UNIQUE INDEX "legal_documents_stable_key_idx" ON "legal_documents" USING btree ("stable_key");
  CREATE INDEX "legal_documents_owner_idx" ON "legal_documents" USING btree ("owner_id");
  CREATE INDEX "legal_documents_verified_by_idx" ON "legal_documents" USING btree ("verified_by_id");
  CREATE INDEX "legal_documents_updated_at_idx" ON "legal_documents" USING btree ("updated_at");
  CREATE INDEX "legal_documents_created_at_idx" ON "legal_documents" USING btree ("created_at");
  CREATE INDEX "legal_documents__status_idx" ON "legal_documents" USING btree ("_status");
  CREATE UNIQUE INDEX "legal_documents_locales_locale_parent_id_unique" ON "legal_documents_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_legal_documents_v_parent_idx" ON "_legal_documents_v" USING btree ("parent_id");
  CREATE INDEX "_legal_documents_v_version_version_kind_idx" ON "_legal_documents_v" USING btree ("version_kind");
  CREATE INDEX "_legal_documents_v_version_version_stable_key_idx" ON "_legal_documents_v" USING btree ("version_stable_key");
  CREATE INDEX "_legal_documents_v_version_version_owner_idx" ON "_legal_documents_v" USING btree ("version_owner_id");
  CREATE INDEX "_legal_documents_v_version_version_verified_by_idx" ON "_legal_documents_v" USING btree ("version_verified_by_id");
  CREATE INDEX "_legal_documents_v_version_version_updated_at_idx" ON "_legal_documents_v" USING btree ("version_updated_at");
  CREATE INDEX "_legal_documents_v_version_version_created_at_idx" ON "_legal_documents_v" USING btree ("version_created_at");
  CREATE INDEX "_legal_documents_v_version_version__status_idx" ON "_legal_documents_v" USING btree ("version__status");
  CREATE INDEX "_legal_documents_v_created_at_idx" ON "_legal_documents_v" USING btree ("created_at");
  CREATE INDEX "_legal_documents_v_updated_at_idx" ON "_legal_documents_v" USING btree ("updated_at");
  CREATE INDEX "_legal_documents_v_snapshot_idx" ON "_legal_documents_v" USING btree ("snapshot");
  CREATE INDEX "_legal_documents_v_published_locale_idx" ON "_legal_documents_v" USING btree ("published_locale");
  CREATE INDEX "_legal_documents_v_latest_idx" ON "_legal_documents_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_legal_documents_v_locales_locale_parent_id_unique" ON "_legal_documents_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "enquiry_sink_reference_idx" ON "enquiry_sink" USING btree ("reference");
  CREATE UNIQUE INDEX "enquiry_sink_idempotency_key_idx" ON "enquiry_sink" USING btree ("idempotency_key");
  CREATE INDEX "enquiry_sink_updated_at_idx" ON "enquiry_sink" USING btree ("updated_at");
  CREATE INDEX "enquiry_sink_created_at_idx" ON "enquiry_sink" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_plans_id_idx" ON "payload_locked_documents_rels" USING btree ("plans_id");
  CREATE INDEX "payload_locked_documents_rels_groups_id_idx" ON "payload_locked_documents_rels" USING btree ("groups_id");
  CREATE INDEX "payload_locked_documents_rels_auctions_id_idx" ON "payload_locked_documents_rels" USING btree ("auctions_id");
  CREATE INDEX "payload_locked_documents_rels_branches_id_idx" ON "payload_locked_documents_rels" USING btree ("branches_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_legal_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("legal_documents_id");
  CREATE INDEX "payload_locked_documents_rels_enquiry_sink_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiry_sink_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings__status_idx" ON "site_settings" USING btree ("_status");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_version__status_idx" ON "_site_settings_v" USING btree ("version__status");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE INDEX "_site_settings_v_snapshot_idx" ON "_site_settings_v" USING btree ("snapshot");
  CREATE INDEX "_site_settings_v_published_locale_idx" ON "_site_settings_v" USING btree ("published_locale");
  CREATE INDEX "_site_settings_v_latest_idx" ON "_site_settings_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_site_settings_v_locales_locale_parent_id_unique" ON "_site_settings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_primary_items_order_idx" ON "navigation_primary_items" USING btree ("_order");
  CREATE INDEX "navigation_primary_items_parent_id_idx" ON "navigation_primary_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_primary_items_locales_locale_parent_id_unique" ON "navigation_primary_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_help_items_order_idx" ON "navigation_help_items" USING btree ("_order");
  CREATE INDEX "navigation_help_items_parent_id_idx" ON "navigation_help_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_help_items_locales_locale_parent_id_unique" ON "navigation_help_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_items_order_idx" ON "navigation_footer_items" USING btree ("_order");
  CREATE INDEX "navigation_footer_items_parent_id_idx" ON "navigation_footer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_footer_items_locales_locale_parent_id_unique" ON "navigation_footer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation__status_idx" ON "navigation" USING btree ("_status");
  CREATE INDEX "_navigation_v_version_primary_items_order_idx" ON "_navigation_v_version_primary_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_primary_items_parent_id_idx" ON "_navigation_v_version_primary_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_primary_items_locales_locale_parent_id" ON "_navigation_v_version_primary_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_help_items_order_idx" ON "_navigation_v_version_help_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_help_items_parent_id_idx" ON "_navigation_v_version_help_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_help_items_locales_locale_parent_id_un" ON "_navigation_v_version_help_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_footer_items_order_idx" ON "_navigation_v_version_footer_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_footer_items_parent_id_idx" ON "_navigation_v_version_footer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_v_version_footer_items_locales_locale_parent_id_" ON "_navigation_v_version_footer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_v_version_version__status_idx" ON "_navigation_v" USING btree ("version__status");
  CREATE INDEX "_navigation_v_created_at_idx" ON "_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "_navigation_v" USING btree ("updated_at");
  CREATE INDEX "_navigation_v_snapshot_idx" ON "_navigation_v" USING btree ("snapshot");
  CREATE INDEX "_navigation_v_published_locale_idx" ON "_navigation_v" USING btree ("published_locale");
  CREATE INDEX "_navigation_v_latest_idx" ON "_navigation_v" USING btree ("latest");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "plans" CASCADE;
  DROP TABLE "plans_locales" CASCADE;
  DROP TABLE "_plans_v" CASCADE;
  DROP TABLE "_plans_v_locales" CASCADE;
  DROP TABLE "groups" CASCADE;
  DROP TABLE "_groups_v" CASCADE;
  DROP TABLE "auctions" CASCADE;
  DROP TABLE "auctions_locales" CASCADE;
  DROP TABLE "_auctions_v" CASCADE;
  DROP TABLE "_auctions_v_locales" CASCADE;
  DROP TABLE "branches_address_lines" CASCADE;
  DROP TABLE "branches" CASCADE;
  DROP TABLE "branches_locales" CASCADE;
  DROP TABLE "_branches_v_version_address_lines" CASCADE;
  DROP TABLE "_branches_v" CASCADE;
  DROP TABLE "_branches_v_locales" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_locales" CASCADE;
  DROP TABLE "_faqs_v" CASCADE;
  DROP TABLE "_faqs_v_locales" CASCADE;
  DROP TABLE "legal_documents" CASCADE;
  DROP TABLE "legal_documents_locales" CASCADE;
  DROP TABLE "_legal_documents_v" CASCADE;
  DROP TABLE "_legal_documents_v_locales" CASCADE;
  DROP TABLE "enquiry_sink" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  DROP TABLE "_site_settings_v_locales" CASCADE;
  DROP TABLE "navigation_primary_items" CASCADE;
  DROP TABLE "navigation_primary_items_locales" CASCADE;
  DROP TABLE "navigation_help_items" CASCADE;
  DROP TABLE "navigation_help_items_locales" CASCADE;
  DROP TABLE "navigation_footer_items" CASCADE;
  DROP TABLE "navigation_footer_items_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "_navigation_v_version_primary_items" CASCADE;
  DROP TABLE "_navigation_v_version_primary_items_locales" CASCADE;
  DROP TABLE "_navigation_v_version_help_items" CASCADE;
  DROP TABLE "_navigation_v_version_help_items_locales" CASCADE;
  DROP TABLE "_navigation_v_version_footer_items" CASCADE;
  DROP TABLE "_navigation_v_version_footer_items_locales" CASCADE;
  DROP TABLE "_navigation_v" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_media_publication_target";
  DROP TYPE "public"."enum_media_publisher_approval";
  DROP TYPE "public"."enum_media_rights_status";
  DROP TYPE "public"."enum_pages_slug";
  DROP TYPE "public"."enum_pages_content_classification";
  DROP TYPE "public"."enum_pages_publication_target";
  DROP TYPE "public"."enum_pages_tamil_review_status";
  DROP TYPE "public"."enum_pages_legal_review_status";
  DROP TYPE "public"."enum_pages_publisher_approval";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_slug";
  DROP TYPE "public"."enum__pages_v_version_content_classification";
  DROP TYPE "public"."enum__pages_v_version_publication_target";
  DROP TYPE "public"."enum__pages_v_version_tamil_review_status";
  DROP TYPE "public"."enum__pages_v_version_legal_review_status";
  DROP TYPE "public"."enum__pages_v_version_publisher_approval";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_plans_goal";
  DROP TYPE "public"."enum_plans_comfort";
  DROP TYPE "public"."enum_plans_sample_status";
  DROP TYPE "public"."enum_plans_publication_target";
  DROP TYPE "public"."enum_plans_tamil_review_status";
  DROP TYPE "public"."enum_plans_legal_review_status";
  DROP TYPE "public"."enum_plans_publisher_approval";
  DROP TYPE "public"."enum_plans_status";
  DROP TYPE "public"."enum__plans_v_version_goal";
  DROP TYPE "public"."enum__plans_v_version_comfort";
  DROP TYPE "public"."enum__plans_v_version_sample_status";
  DROP TYPE "public"."enum__plans_v_version_publication_target";
  DROP TYPE "public"."enum__plans_v_version_tamil_review_status";
  DROP TYPE "public"."enum__plans_v_version_legal_review_status";
  DROP TYPE "public"."enum__plans_v_version_publisher_approval";
  DROP TYPE "public"."enum__plans_v_version_status";
  DROP TYPE "public"."enum__plans_v_published_locale";
  DROP TYPE "public"."enum_groups_public_status";
  DROP TYPE "public"."enum_groups_publication_target";
  DROP TYPE "public"."enum_groups_tamil_review_status";
  DROP TYPE "public"."enum_groups_legal_review_status";
  DROP TYPE "public"."enum_groups_publisher_approval";
  DROP TYPE "public"."enum_groups_status";
  DROP TYPE "public"."enum__groups_v_version_public_status";
  DROP TYPE "public"."enum__groups_v_version_publication_target";
  DROP TYPE "public"."enum__groups_v_version_tamil_review_status";
  DROP TYPE "public"."enum__groups_v_version_legal_review_status";
  DROP TYPE "public"."enum__groups_v_version_publisher_approval";
  DROP TYPE "public"."enum__groups_v_version_status";
  DROP TYPE "public"."enum__groups_v_published_locale";
  DROP TYPE "public"."enum_auctions_auction_status";
  DROP TYPE "public"."enum_auctions_publication_target";
  DROP TYPE "public"."enum_auctions_tamil_review_status";
  DROP TYPE "public"."enum_auctions_legal_review_status";
  DROP TYPE "public"."enum_auctions_publisher_approval";
  DROP TYPE "public"."enum_auctions_status";
  DROP TYPE "public"."enum__auctions_v_version_auction_status";
  DROP TYPE "public"."enum__auctions_v_version_publication_target";
  DROP TYPE "public"."enum__auctions_v_version_tamil_review_status";
  DROP TYPE "public"."enum__auctions_v_version_legal_review_status";
  DROP TYPE "public"."enum__auctions_v_version_publisher_approval";
  DROP TYPE "public"."enum__auctions_v_version_status";
  DROP TYPE "public"."enum__auctions_v_published_locale";
  DROP TYPE "public"."enum_branches_directions_status";
  DROP TYPE "public"."enum_branches_contact_status";
  DROP TYPE "public"."enum_branches_publication_target";
  DROP TYPE "public"."enum_branches_tamil_review_status";
  DROP TYPE "public"."enum_branches_legal_review_status";
  DROP TYPE "public"."enum_branches_publisher_approval";
  DROP TYPE "public"."enum_branches_status";
  DROP TYPE "public"."enum__branches_v_version_directions_status";
  DROP TYPE "public"."enum__branches_v_version_contact_status";
  DROP TYPE "public"."enum__branches_v_version_publication_target";
  DROP TYPE "public"."enum__branches_v_version_tamil_review_status";
  DROP TYPE "public"."enum__branches_v_version_legal_review_status";
  DROP TYPE "public"."enum__branches_v_version_publisher_approval";
  DROP TYPE "public"."enum__branches_v_version_status";
  DROP TYPE "public"."enum__branches_v_published_locale";
  DROP TYPE "public"."enum_faqs_publication_target";
  DROP TYPE "public"."enum_faqs_tamil_review_status";
  DROP TYPE "public"."enum_faqs_legal_review_status";
  DROP TYPE "public"."enum_faqs_publisher_approval";
  DROP TYPE "public"."enum_faqs_status";
  DROP TYPE "public"."enum__faqs_v_version_publication_target";
  DROP TYPE "public"."enum__faqs_v_version_tamil_review_status";
  DROP TYPE "public"."enum__faqs_v_version_legal_review_status";
  DROP TYPE "public"."enum__faqs_v_version_publisher_approval";
  DROP TYPE "public"."enum__faqs_v_version_status";
  DROP TYPE "public"."enum__faqs_v_published_locale";
  DROP TYPE "public"."enum_legal_documents_kind";
  DROP TYPE "public"."enum_legal_documents_document_status";
  DROP TYPE "public"."enum_legal_documents_publication_target";
  DROP TYPE "public"."enum_legal_documents_tamil_review_status";
  DROP TYPE "public"."enum_legal_documents_legal_review_status";
  DROP TYPE "public"."enum_legal_documents_publisher_approval";
  DROP TYPE "public"."enum_legal_documents_status";
  DROP TYPE "public"."enum__legal_documents_v_version_kind";
  DROP TYPE "public"."enum__legal_documents_v_version_document_status";
  DROP TYPE "public"."enum__legal_documents_v_version_publication_target";
  DROP TYPE "public"."enum__legal_documents_v_version_tamil_review_status";
  DROP TYPE "public"."enum__legal_documents_v_version_legal_review_status";
  DROP TYPE "public"."enum__legal_documents_v_version_publisher_approval";
  DROP TYPE "public"."enum__legal_documents_v_version_status";
  DROP TYPE "public"."enum__legal_documents_v_published_locale";
  DROP TYPE "public"."enum_site_settings_default_locale";
  DROP TYPE "public"."enum_site_settings_verified_contact_status";
  DROP TYPE "public"."enum_site_settings_status";
  DROP TYPE "public"."enum__site_settings_v_version_default_locale";
  DROP TYPE "public"."enum__site_settings_v_version_verified_contact_status";
  DROP TYPE "public"."enum__site_settings_v_version_status";
  DROP TYPE "public"."enum__site_settings_v_published_locale";
  DROP TYPE "public"."enum_navigation_primary_items_route_key";
  DROP TYPE "public"."enum_navigation_help_items_route_key";
  DROP TYPE "public"."enum_navigation_footer_items_route_key";
  DROP TYPE "public"."enum_navigation_status";
  DROP TYPE "public"."enum__navigation_v_version_primary_items_route_key";
  DROP TYPE "public"."enum__navigation_v_version_help_items_route_key";
  DROP TYPE "public"."enum__navigation_v_version_footer_items_route_key";
  DROP TYPE "public"."enum__navigation_v_version_status";
  DROP TYPE "public"."enum__navigation_v_published_locale";`)
}
