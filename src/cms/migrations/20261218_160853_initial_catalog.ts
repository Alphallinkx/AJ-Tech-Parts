import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_products_condition" AS ENUM('Genuine', 'OEM', 'Aftermarket');
  CREATE TYPE "public"."enum_products_availability" AS ENUM('In stock', 'On request', 'Out of stock');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_version_condition" AS ENUM('Genuine', 'OEM', 'Aftermarket');
  CREATE TYPE "public"."enum__products_v_version_availability" AS ENUM('In stock', 'On request', 'Out of stock');
  CREATE TYPE "public"."enum__products_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_guides_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__guides_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pages_blocks_hero_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_hero_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_hero_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_hero_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_search_hero_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_search_hero_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_search_hero_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_search_hero_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_marquee_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_marquee_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_marquee_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_marquee_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_trust_badges_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_trust_badges_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_trust_badges_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_trust_badges_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_source" AS ENUM('Featured', 'Category', 'Machine', 'Manual');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_machine_grid_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_machine_grid_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_machine_grid_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_machine_grid_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_category_grid_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_export_network_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_export_network_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_export_network_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_export_network_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_capabilities_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_capabilities_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_capabilities_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_capabilities_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_stats_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_stats_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_stats_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_stats_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_guides_teaser_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_guides_teaser_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_guides_teaser_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_guides_teaser_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_certificates_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_certificates_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_certificates_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_certificates_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_cta_band_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_cta_band_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_cta_band_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_cta_band_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_faq_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_faq_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_faq_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_faq_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_image_text_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_image_text_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_image_text_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_image_text_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_gallery_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_gallery_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_gallery_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_gallery_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_steps_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_steps_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_steps_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_steps_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_blocks_divider_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum_pages_blocks_divider_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum_pages_blocks_divider_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum_pages_blocks_divider_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_search_hero_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_search_hero_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_search_hero_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_search_hero_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_trust_badges_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_trust_badges_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_trust_badges_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_trust_badges_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_source" AS ENUM('Featured', 'Category', 'Machine', 'Manual');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_machine_grid_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_machine_grid_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_machine_grid_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_machine_grid_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_category_grid_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_export_network_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_export_network_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_export_network_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_export_network_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_capabilities_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_capabilities_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_capabilities_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_capabilities_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_guides_teaser_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_guides_teaser_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_guides_teaser_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_guides_teaser_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_certificates_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_certificates_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_certificates_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_certificates_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_band_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_band_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_band_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_band_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_background" AS ENUM('Black', 'Charcoal', 'Paper', 'White');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_padding" AS ENUM('S', 'M', 'L', 'XL');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_width" AS ENUM('Standard', 'Narrow', 'Wide');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_entrance" AS ENUM('None', 'Fade up', 'Mask reveal', 'Slant wipe', 'Stagger');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_inquiries_subject" AS ENUM('Product inquiry', 'Bulk order', 'Export', 'Other');
  CREATE TYPE "public"."enum_inquiries_status" AS ENUM('New', 'Contacted', 'Closed');
  CREATE TYPE "public"."enum_rfqs_status" AS ENUM('New', 'Contacted', 'Closed');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor',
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
  	"alt" varchar NOT NULL,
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
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar
  );
  
  CREATE TABLE "rfq_files" (
  	"id" serial PRIMARY KEY NOT NULL,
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
  
  CREATE TABLE "form_attempts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_cross_reference_numbers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar
  );
  
  CREATE TABLE "products_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "products_specifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"part_number" varchar,
  	"part_number_search" varchar,
  	"hsn_code" varchar,
  	"category_id" integer,
  	"short_description" varchar,
  	"description" jsonb,
  	"dimensions" varchar,
  	"weight" varchar,
  	"material" varchar,
  	"condition" "enum_products_condition" DEFAULT 'Aftermarket',
  	"availability" "enum_products_availability" DEFAULT 'On request',
  	"moq" numeric DEFAULT 1,
  	"featured" boolean,
  	"fast_moving" boolean,
  	"shipping" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_products_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"brands_id" integer,
  	"machines_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "_products_v_version_cross_reference_numbers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_specifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_part_number" varchar,
  	"version_part_number_search" varchar,
  	"version_hsn_code" varchar,
  	"version_category_id" integer,
  	"version_short_description" varchar,
  	"version_description" jsonb,
  	"version_dimensions" varchar,
  	"version_weight" varchar,
  	"version_material" varchar,
  	"version_condition" "enum__products_v_version_condition" DEFAULT 'Aftermarket',
  	"version_availability" "enum__products_v_version_availability" DEFAULT 'On request',
  	"version_moq" numeric DEFAULT 1,
  	"version_featured" boolean,
  	"version_fast_moving" boolean,
  	"version_shipping" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__products_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_products_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"brands_id" integer,
  	"machines_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"image_id" integer,
  	"icon" varchar,
  	"description" varchar,
  	"order" numeric,
  	"parent_id" integer,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "brands" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"logo_id" integer,
  	"description" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "machines_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"years" varchar,
  	"engine" varchar,
  	"pump" varchar,
  	"notes" varchar
  );
  
  CREATE TABLE "machines_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar
  );
  
  CREATE TABLE "machines" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"brand_id" integer,
  	"image_id" integer,
  	"description" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "destinations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"flag_id" integer,
  	"sea" varchar,
  	"air" varchar,
  	"ports" varchar,
  	"description" varchar,
  	"content" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "guides" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"image_id" integer,
  	"description" varchar,
  	"content" jsonb,
  	"category" varchar,
  	"author" varchar,
  	"published_at" timestamp(3) with time zone,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_guides_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_guides_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_image_id" integer,
  	"version_description" varchar,
  	"version_content" jsonb,
  	"version_category" varchar,
  	"version_author" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__guides_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "certificates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"issuer" varchar,
  	"number" varchar,
  	"image_id" integer,
  	"valid_until" timestamp(3) with time zone,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_hero_background",
  	"padding" "enum_pages_blocks_hero_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_hero_width",
  	"entrance" "enum_pages_blocks_hero_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_search_hero_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_search_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_search_hero_background",
  	"padding" "enum_pages_blocks_search_hero_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_search_hero_width",
  	"entrance" "enum_pages_blocks_search_hero_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_quick_links_background",
  	"padding" "enum_pages_blocks_quick_links_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_quick_links_width",
  	"entrance" "enum_pages_blocks_quick_links_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_marquee_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_marquee_background",
  	"padding" "enum_pages_blocks_marquee_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_marquee_width",
  	"entrance" "enum_pages_blocks_marquee_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_trust_badges_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_trust_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_trust_badges_background",
  	"padding" "enum_pages_blocks_trust_badges_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_trust_badges_width",
  	"entrance" "enum_pages_blocks_trust_badges_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_whats_app_photo_c_t_a_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_whats_app_photo_c_t_a" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_whats_app_photo_c_t_a_background",
  	"padding" "enum_pages_blocks_whats_app_photo_c_t_a_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_whats_app_photo_c_t_a_width",
  	"entrance" "enum_pages_blocks_whats_app_photo_c_t_a_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"source" "enum_pages_blocks_product_grid_source" DEFAULT 'Featured',
  	"category_id" integer,
  	"machine_id" integer,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_product_grid_background",
  	"padding" "enum_pages_blocks_product_grid_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_product_grid_width",
  	"entrance" "enum_pages_blocks_product_grid_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_machine_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_machine_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_machine_grid_background",
  	"padding" "enum_pages_blocks_machine_grid_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_machine_grid_width",
  	"entrance" "enum_pages_blocks_machine_grid_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_category_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_category_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_category_grid_background",
  	"padding" "enum_pages_blocks_category_grid_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_category_grid_width",
  	"entrance" "enum_pages_blocks_category_grid_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_export_network_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_export_network" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_export_network_background",
  	"padding" "enum_pages_blocks_export_network_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_export_network_width",
  	"entrance" "enum_pages_blocks_export_network_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_capabilities_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_capabilities_background",
  	"padding" "enum_pages_blocks_capabilities_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_capabilities_width",
  	"entrance" "enum_pages_blocks_capabilities_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_stats_background",
  	"padding" "enum_pages_blocks_stats_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_stats_width",
  	"entrance" "enum_pages_blocks_stats_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_guides_teaser_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_guides_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_guides_teaser_background",
  	"padding" "enum_pages_blocks_guides_teaser_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_guides_teaser_width",
  	"entrance" "enum_pages_blocks_guides_teaser_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_certificates_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_certificates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_certificates_background",
  	"padding" "enum_pages_blocks_certificates_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_certificates_width",
  	"entrance" "enum_pages_blocks_certificates_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_band_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_cta_band_background",
  	"padding" "enum_pages_blocks_cta_band_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_cta_band_width",
  	"entrance" "enum_pages_blocks_cta_band_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_faq_background",
  	"padding" "enum_pages_blocks_faq_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_faq_width",
  	"entrance" "enum_pages_blocks_faq_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_image_text_background",
  	"padding" "enum_pages_blocks_image_text_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_image_text_width",
  	"entrance" "enum_pages_blocks_image_text_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"content" jsonb,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_rich_text_background",
  	"padding" "enum_pages_blocks_rich_text_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_rich_text_width",
  	"entrance" "enum_pages_blocks_rich_text_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_gallery_background",
  	"padding" "enum_pages_blocks_gallery_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_gallery_width",
  	"entrance" "enum_pages_blocks_gallery_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_steps_background",
  	"padding" "enum_pages_blocks_steps_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_steps_width",
  	"entrance" "enum_pages_blocks_steps_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_divider_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum_pages_blocks_divider_background",
  	"padding" "enum_pages_blocks_divider_padding" DEFAULT 'L',
  	"width" "enum_pages_blocks_divider_width",
  	"entrance" "enum_pages_blocks_divider_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"description" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_hero_background",
  	"padding" "enum__pages_v_blocks_hero_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_hero_width",
  	"entrance" "enum__pages_v_blocks_hero_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_search_hero_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_search_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_search_hero_background",
  	"padding" "enum__pages_v_blocks_search_hero_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_search_hero_width",
  	"entrance" "enum__pages_v_blocks_search_hero_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_quick_links_background",
  	"padding" "enum__pages_v_blocks_quick_links_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_quick_links_width",
  	"entrance" "enum__pages_v_blocks_quick_links_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_marquee_background",
  	"padding" "enum__pages_v_blocks_marquee_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_marquee_width",
  	"entrance" "enum__pages_v_blocks_marquee_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_trust_badges_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_trust_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_trust_badges_background",
  	"padding" "enum__pages_v_blocks_trust_badges_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_trust_badges_width",
  	"entrance" "enum__pages_v_blocks_trust_badges_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_whats_app_photo_c_t_a_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_whats_app_photo_c_t_a" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_whats_app_photo_c_t_a_background",
  	"padding" "enum__pages_v_blocks_whats_app_photo_c_t_a_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_whats_app_photo_c_t_a_width",
  	"entrance" "enum__pages_v_blocks_whats_app_photo_c_t_a_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"source" "enum__pages_v_blocks_product_grid_source" DEFAULT 'Featured',
  	"category_id" integer,
  	"machine_id" integer,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_product_grid_background",
  	"padding" "enum__pages_v_blocks_product_grid_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_product_grid_width",
  	"entrance" "enum__pages_v_blocks_product_grid_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_machine_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_machine_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_machine_grid_background",
  	"padding" "enum__pages_v_blocks_machine_grid_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_machine_grid_width",
  	"entrance" "enum__pages_v_blocks_machine_grid_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_category_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_category_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_category_grid_background",
  	"padding" "enum__pages_v_blocks_category_grid_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_category_grid_width",
  	"entrance" "enum__pages_v_blocks_category_grid_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_export_network_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_export_network" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_export_network_background",
  	"padding" "enum__pages_v_blocks_export_network_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_export_network_width",
  	"entrance" "enum__pages_v_blocks_export_network_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_capabilities_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_capabilities_background",
  	"padding" "enum__pages_v_blocks_capabilities_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_capabilities_width",
  	"entrance" "enum__pages_v_blocks_capabilities_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_stats_background",
  	"padding" "enum__pages_v_blocks_stats_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_stats_width",
  	"entrance" "enum__pages_v_blocks_stats_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guides_teaser_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guides_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_guides_teaser_background",
  	"padding" "enum__pages_v_blocks_guides_teaser_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_guides_teaser_width",
  	"entrance" "enum__pages_v_blocks_guides_teaser_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certificates_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certificates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_certificates_background",
  	"padding" "enum__pages_v_blocks_certificates_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_certificates_width",
  	"entrance" "enum__pages_v_blocks_certificates_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_band_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_cta_band_background",
  	"padding" "enum__pages_v_blocks_cta_band_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_cta_band_width",
  	"entrance" "enum__pages_v_blocks_cta_band_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_faq_background",
  	"padding" "enum__pages_v_blocks_faq_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_faq_width",
  	"entrance" "enum__pages_v_blocks_faq_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_image_text_background",
  	"padding" "enum__pages_v_blocks_image_text_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_image_text_width",
  	"entrance" "enum__pages_v_blocks_image_text_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"content" jsonb,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_rich_text_background",
  	"padding" "enum__pages_v_blocks_rich_text_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_rich_text_width",
  	"entrance" "enum__pages_v_blocks_rich_text_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_gallery_background",
  	"padding" "enum__pages_v_blocks_gallery_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_gallery_width",
  	"entrance" "enum__pages_v_blocks_gallery_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_steps_background",
  	"padding" "enum__pages_v_blocks_steps_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_steps_width",
  	"entrance" "enum__pages_v_blocks_steps_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_divider_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"body" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"link_label" varchar,
  	"href" varchar,
  	"limit" numeric,
  	"disabled" boolean,
  	"background" "enum__pages_v_blocks_divider_background",
  	"padding" "enum__pages_v_blocks_divider_padding" DEFAULT 'L',
  	"width" "enum__pages_v_blocks_divider_width",
  	"entrance" "enum__pages_v_blocks_divider_entrance" DEFAULT 'Fade up',
  	"delay" numeric,
  	"hide_on_mobile" boolean,
  	"hide_on_desktop" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_description" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "inquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"company" varchar,
  	"email" varchar NOT NULL,
  	"whatsapp" varchar,
  	"subject" "enum_inquiries_subject",
  	"message" varchar,
  	"status" "enum_inquiries_status" DEFAULT 'New',
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "rfqs_parts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"part_number" varchar,
  	"quantity" numeric,
  	"notes" varchar
  );
  
  CREATE TABLE "rfqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"company" varchar,
  	"email" varchar NOT NULL,
  	"whatsapp" varchar,
  	"reference" varchar NOT NULL,
  	"business_type" varchar,
  	"country" varchar,
  	"brand" varchar,
  	"machine" varchar,
  	"shipping" varchar,
  	"urgency" varchar,
  	"port" varchar,
  	"notes" varchar,
  	"status" "enum_rfqs_status" DEFAULT 'New',
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "rfqs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"rfq_files_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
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
  	"rfq_files_id" integer,
  	"form_attempts_id" integer,
  	"products_id" integer,
  	"categories_id" integer,
  	"brands_id" integer,
  	"machines_id" integer,
  	"destinations_id" integer,
  	"guides_id" integer,
  	"certificates_id" integer,
  	"pages_id" integer,
  	"inquiries_id" integer,
  	"rfqs_id" integer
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
  
  CREATE TABLE "site_settings_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"logo_id" integer,
  	"trust_line" varchar,
  	"phone" varchar,
  	"whatsapp" varchar,
  	"email" varchar,
  	"address" varchar,
  	"maps_url" varchar,
  	"maps_embed" varchar,
  	"hours" varchar,
  	"certification" varchar,
  	"disclaimer" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"product_template" varchar,
  	"general_template" varchar,
  	"photo_template" varchar,
  	"machine_template" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_links_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "theme" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"primary" varchar,
  	"accent" varchar,
  	"background" varchar,
  	"text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "announcement" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean,
  	"text" varchar,
  	"href" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_cross_reference_numbers" ADD CONSTRAINT "products_cross_reference_numbers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_images" ADD CONSTRAINT "products_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_images" ADD CONSTRAINT "products_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_specifications" ADD CONSTRAINT "products_specifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_cross_reference_numbers" ADD CONSTRAINT "_products_v_version_cross_reference_numbers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_images" ADD CONSTRAINT "_products_v_version_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_images" ADD CONSTRAINT "_products_v_version_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_specifications" ADD CONSTRAINT "_products_v_version_specifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_variants" ADD CONSTRAINT "machines_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_faq" ADD CONSTRAINT "machines_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines" ADD CONSTRAINT "machines_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines" ADD CONSTRAINT "machines_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines" ADD CONSTRAINT "machines_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "destinations" ADD CONSTRAINT "destinations_flag_id_media_id_fk" FOREIGN KEY ("flag_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "destinations" ADD CONSTRAINT "destinations_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides" ADD CONSTRAINT "guides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides" ADD CONSTRAINT "guides_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_parent_id_guides_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guides"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_items" ADD CONSTRAINT "pages_blocks_hero_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_items" ADD CONSTRAINT "pages_blocks_hero_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_search_hero_items" ADD CONSTRAINT "pages_blocks_search_hero_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_search_hero_items" ADD CONSTRAINT "pages_blocks_search_hero_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_search_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_search_hero" ADD CONSTRAINT "pages_blocks_search_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_search_hero" ADD CONSTRAINT "pages_blocks_search_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links" ADD CONSTRAINT "pages_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links" ADD CONSTRAINT "pages_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_items" ADD CONSTRAINT "pages_blocks_marquee_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_items" ADD CONSTRAINT "pages_blocks_marquee_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee" ADD CONSTRAINT "pages_blocks_marquee_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee" ADD CONSTRAINT "pages_blocks_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_badges_items" ADD CONSTRAINT "pages_blocks_trust_badges_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_badges_items" ADD CONSTRAINT "pages_blocks_trust_badges_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust_badges"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_badges" ADD CONSTRAINT "pages_blocks_trust_badges_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_badges" ADD CONSTRAINT "pages_blocks_trust_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_whats_app_photo_c_t_a_items" ADD CONSTRAINT "pages_blocks_whats_app_photo_c_t_a_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_whats_app_photo_c_t_a_items" ADD CONSTRAINT "pages_blocks_whats_app_photo_c_t_a_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_whats_app_photo_c_t_a"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_whats_app_photo_c_t_a" ADD CONSTRAINT "pages_blocks_whats_app_photo_c_t_a_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_whats_app_photo_c_t_a" ADD CONSTRAINT "pages_blocks_whats_app_photo_c_t_a_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid_items" ADD CONSTRAINT "pages_blocks_product_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid_items" ADD CONSTRAINT "pages_blocks_product_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_product_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_machine_id_machines_id_fk" FOREIGN KEY ("machine_id") REFERENCES "public"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_machine_grid_items" ADD CONSTRAINT "pages_blocks_machine_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_machine_grid_items" ADD CONSTRAINT "pages_blocks_machine_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_machine_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_machine_grid" ADD CONSTRAINT "pages_blocks_machine_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_machine_grid" ADD CONSTRAINT "pages_blocks_machine_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_items" ADD CONSTRAINT "pages_blocks_category_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid_items" ADD CONSTRAINT "pages_blocks_category_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_category_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid" ADD CONSTRAINT "pages_blocks_category_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_grid" ADD CONSTRAINT "pages_blocks_category_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_export_network_items" ADD CONSTRAINT "pages_blocks_export_network_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_export_network_items" ADD CONSTRAINT "pages_blocks_export_network_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_export_network"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_export_network" ADD CONSTRAINT "pages_blocks_export_network_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_export_network" ADD CONSTRAINT "pages_blocks_export_network_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_capabilities_items" ADD CONSTRAINT "pages_blocks_capabilities_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_capabilities_items" ADD CONSTRAINT "pages_blocks_capabilities_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_capabilities" ADD CONSTRAINT "pages_blocks_capabilities_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_capabilities" ADD CONSTRAINT "pages_blocks_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides_teaser_items" ADD CONSTRAINT "pages_blocks_guides_teaser_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides_teaser_items" ADD CONSTRAINT "pages_blocks_guides_teaser_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guides_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides_teaser" ADD CONSTRAINT "pages_blocks_guides_teaser_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides_teaser" ADD CONSTRAINT "pages_blocks_guides_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certificates_items" ADD CONSTRAINT "pages_blocks_certificates_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_certificates_items" ADD CONSTRAINT "pages_blocks_certificates_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certificates" ADD CONSTRAINT "pages_blocks_certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_certificates" ADD CONSTRAINT "pages_blocks_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_band_items" ADD CONSTRAINT "pages_blocks_cta_band_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_band_items" ADD CONSTRAINT "pages_blocks_cta_band_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_band" ADD CONSTRAINT "pages_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_band" ADD CONSTRAINT "pages_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_items" ADD CONSTRAINT "pages_blocks_image_text_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_items" ADD CONSTRAINT "pages_blocks_image_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text" ADD CONSTRAINT "pages_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text" ADD CONSTRAINT "pages_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_items" ADD CONSTRAINT "pages_blocks_rich_text_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_items" ADD CONSTRAINT "pages_blocks_rich_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_items" ADD CONSTRAINT "pages_blocks_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_items" ADD CONSTRAINT "pages_blocks_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_items" ADD CONSTRAINT "pages_blocks_steps_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_items" ADD CONSTRAINT "pages_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps" ADD CONSTRAINT "pages_blocks_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps" ADD CONSTRAINT "pages_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider_items" ADD CONSTRAINT "pages_blocks_divider_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider_items" ADD CONSTRAINT "pages_blocks_divider_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_divider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider" ADD CONSTRAINT "pages_blocks_divider_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider" ADD CONSTRAINT "pages_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_items" ADD CONSTRAINT "_pages_v_blocks_hero_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_items" ADD CONSTRAINT "_pages_v_blocks_hero_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_search_hero_items" ADD CONSTRAINT "_pages_v_blocks_search_hero_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_search_hero_items" ADD CONSTRAINT "_pages_v_blocks_search_hero_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_search_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_search_hero" ADD CONSTRAINT "_pages_v_blocks_search_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_search_hero" ADD CONSTRAINT "_pages_v_blocks_search_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD CONSTRAINT "_pages_v_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD CONSTRAINT "_pages_v_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_items" ADD CONSTRAINT "_pages_v_blocks_marquee_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_items" ADD CONSTRAINT "_pages_v_blocks_marquee_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee" ADD CONSTRAINT "_pages_v_blocks_marquee_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee" ADD CONSTRAINT "_pages_v_blocks_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_trust_badges_items" ADD CONSTRAINT "_pages_v_blocks_trust_badges_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_trust_badges_items" ADD CONSTRAINT "_pages_v_blocks_trust_badges_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_trust_badges"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_trust_badges" ADD CONSTRAINT "_pages_v_blocks_trust_badges_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_trust_badges" ADD CONSTRAINT "_pages_v_blocks_trust_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_whats_app_photo_c_t_a_items" ADD CONSTRAINT "_pages_v_blocks_whats_app_photo_c_t_a_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_whats_app_photo_c_t_a"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_whats_app_photo_c_t_a_items" ADD CONSTRAINT "_pages_v_blocks_whats_app_photo_c_t_a_items_image_i_bf1dd282_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_whats_app_photo_c_t_a" ADD CONSTRAINT "_pages_v_blocks_whats_app_photo_c_t_a_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_whats_app_photo_c_t_a" ADD CONSTRAINT "_pages_v_blocks_whats_app_photo_c_t_a_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid_items" ADD CONSTRAINT "_pages_v_blocks_product_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid_items" ADD CONSTRAINT "_pages_v_blocks_product_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_product_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_machine_id_machines_id_fk" FOREIGN KEY ("machine_id") REFERENCES "public"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_machine_grid_items" ADD CONSTRAINT "_pages_v_blocks_machine_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_machine_grid_items" ADD CONSTRAINT "_pages_v_blocks_machine_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_machine_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_machine_grid" ADD CONSTRAINT "_pages_v_blocks_machine_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_machine_grid" ADD CONSTRAINT "_pages_v_blocks_machine_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_items" ADD CONSTRAINT "_pages_v_blocks_category_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid_items" ADD CONSTRAINT "_pages_v_blocks_category_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_category_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD CONSTRAINT "_pages_v_blocks_category_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_category_grid" ADD CONSTRAINT "_pages_v_blocks_category_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_export_network_items" ADD CONSTRAINT "_pages_v_blocks_export_network_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_export_network_items" ADD CONSTRAINT "_pages_v_blocks_export_network_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_export_network"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_export_network" ADD CONSTRAINT "_pages_v_blocks_export_network_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_export_network" ADD CONSTRAINT "_pages_v_blocks_export_network_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capabilities_items" ADD CONSTRAINT "_pages_v_blocks_capabilities_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capabilities_items" ADD CONSTRAINT "_pages_v_blocks_capabilities_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capabilities" ADD CONSTRAINT "_pages_v_blocks_capabilities_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_capabilities" ADD CONSTRAINT "_pages_v_blocks_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items" ADD CONSTRAINT "_pages_v_blocks_stats_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items" ADD CONSTRAINT "_pages_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats" ADD CONSTRAINT "_pages_v_blocks_stats_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats" ADD CONSTRAINT "_pages_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guides_teaser_items" ADD CONSTRAINT "_pages_v_blocks_guides_teaser_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guides_teaser_items" ADD CONSTRAINT "_pages_v_blocks_guides_teaser_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_guides_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guides_teaser" ADD CONSTRAINT "_pages_v_blocks_guides_teaser_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guides_teaser" ADD CONSTRAINT "_pages_v_blocks_guides_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certificates_items" ADD CONSTRAINT "_pages_v_blocks_certificates_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certificates_items" ADD CONSTRAINT "_pages_v_blocks_certificates_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certificates" ADD CONSTRAINT "_pages_v_blocks_certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certificates" ADD CONSTRAINT "_pages_v_blocks_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_band_items" ADD CONSTRAINT "_pages_v_blocks_cta_band_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_band_items" ADD CONSTRAINT "_pages_v_blocks_cta_band_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_band" ADD CONSTRAINT "_pages_v_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_band" ADD CONSTRAINT "_pages_v_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text_items" ADD CONSTRAINT "_pages_v_blocks_image_text_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text_items" ADD CONSTRAINT "_pages_v_blocks_image_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text" ADD CONSTRAINT "_pages_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_text" ADD CONSTRAINT "_pages_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_items" ADD CONSTRAINT "_pages_v_blocks_rich_text_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_items" ADD CONSTRAINT "_pages_v_blocks_rich_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_items" ADD CONSTRAINT "_pages_v_blocks_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_items" ADD CONSTRAINT "_pages_v_blocks_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_items" ADD CONSTRAINT "_pages_v_blocks_steps_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_items" ADD CONSTRAINT "_pages_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps" ADD CONSTRAINT "_pages_v_blocks_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps" ADD CONSTRAINT "_pages_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider_items" ADD CONSTRAINT "_pages_v_blocks_divider_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider_items" ADD CONSTRAINT "_pages_v_blocks_divider_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_divider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider" ADD CONSTRAINT "_pages_v_blocks_divider_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider" ADD CONSTRAINT "_pages_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rfqs_parts" ADD CONSTRAINT "rfqs_parts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rfqs_rels" ADD CONSTRAINT "rfqs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rfqs_rels" ADD CONSTRAINT "rfqs_rels_rfq_files_fk" FOREIGN KEY ("rfq_files_id") REFERENCES "public"."rfq_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_rfq_files_fk" FOREIGN KEY ("rfq_files_id") REFERENCES "public"."rfq_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_attempts_fk" FOREIGN KEY ("form_attempts_id") REFERENCES "public"."form_attempts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certificates_fk" FOREIGN KEY ("certificates_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inquiries_fk" FOREIGN KEY ("inquiries_id") REFERENCES "public"."inquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_rfqs_fk" FOREIGN KEY ("rfqs_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_socials" ADD CONSTRAINT "site_settings_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_links_children" ADD CONSTRAINT "header_links_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_links" ADD CONSTRAINT "header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "rfq_files_updated_at_idx" ON "rfq_files" USING btree ("updated_at");
  CREATE INDEX "rfq_files_created_at_idx" ON "rfq_files" USING btree ("created_at");
  CREATE UNIQUE INDEX "rfq_files_filename_idx" ON "rfq_files" USING btree ("filename");
  CREATE UNIQUE INDEX "form_attempts_key_idx" ON "form_attempts" USING btree ("key");
  CREATE INDEX "form_attempts_updated_at_idx" ON "form_attempts" USING btree ("updated_at");
  CREATE INDEX "form_attempts_created_at_idx" ON "form_attempts" USING btree ("created_at");
  CREATE INDEX "products_cross_reference_numbers_order_idx" ON "products_cross_reference_numbers" USING btree ("_order");
  CREATE INDEX "products_cross_reference_numbers_parent_id_idx" ON "products_cross_reference_numbers" USING btree ("_parent_id");
  CREATE INDEX "products_images_order_idx" ON "products_images" USING btree ("_order");
  CREATE INDEX "products_images_parent_id_idx" ON "products_images" USING btree ("_parent_id");
  CREATE INDEX "products_images_image_idx" ON "products_images" USING btree ("image_id");
  CREATE INDEX "products_specifications_order_idx" ON "products_specifications" USING btree ("_order");
  CREATE INDEX "products_specifications_parent_id_idx" ON "products_specifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE UNIQUE INDEX "products_part_number_idx" ON "products" USING btree ("part_number");
  CREATE INDEX "products_part_number_search_idx" ON "products" USING btree ("part_number_search");
  CREATE INDEX "products_category_idx" ON "products" USING btree ("category_id");
  CREATE INDEX "products_seo_seo_image_idx" ON "products" USING btree ("seo_image_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products__status_idx" ON "products" USING btree ("_status");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_brands_id_idx" ON "products_rels" USING btree ("brands_id");
  CREATE INDEX "products_rels_machines_id_idx" ON "products_rels" USING btree ("machines_id");
  CREATE INDEX "products_rels_products_id_idx" ON "products_rels" USING btree ("products_id");
  CREATE INDEX "_products_v_version_cross_reference_numbers_order_idx" ON "_products_v_version_cross_reference_numbers" USING btree ("_order");
  CREATE INDEX "_products_v_version_cross_reference_numbers_parent_id_idx" ON "_products_v_version_cross_reference_numbers" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_images_order_idx" ON "_products_v_version_images" USING btree ("_order");
  CREATE INDEX "_products_v_version_images_parent_id_idx" ON "_products_v_version_images" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_images_image_idx" ON "_products_v_version_images" USING btree ("image_id");
  CREATE INDEX "_products_v_version_specifications_order_idx" ON "_products_v_version_specifications" USING btree ("_order");
  CREATE INDEX "_products_v_version_specifications_parent_id_idx" ON "_products_v_version_specifications" USING btree ("_parent_id");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_version_slug_idx" ON "_products_v" USING btree ("version_slug");
  CREATE INDEX "_products_v_version_version_part_number_idx" ON "_products_v" USING btree ("version_part_number");
  CREATE INDEX "_products_v_version_version_part_number_search_idx" ON "_products_v" USING btree ("version_part_number_search");
  CREATE INDEX "_products_v_version_version_category_idx" ON "_products_v" USING btree ("version_category_id");
  CREATE INDEX "_products_v_version_seo_version_seo_image_idx" ON "_products_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_version_version__status_idx" ON "_products_v" USING btree ("version__status");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_latest_idx" ON "_products_v" USING btree ("latest");
  CREATE INDEX "_products_v_autosave_idx" ON "_products_v" USING btree ("autosave");
  CREATE INDEX "_products_v_rels_order_idx" ON "_products_v_rels" USING btree ("order");
  CREATE INDEX "_products_v_rels_parent_idx" ON "_products_v_rels" USING btree ("parent_id");
  CREATE INDEX "_products_v_rels_path_idx" ON "_products_v_rels" USING btree ("path");
  CREATE INDEX "_products_v_rels_brands_id_idx" ON "_products_v_rels" USING btree ("brands_id");
  CREATE INDEX "_products_v_rels_machines_id_idx" ON "_products_v_rels" USING btree ("machines_id");
  CREATE INDEX "_products_v_rels_products_id_idx" ON "_products_v_rels" USING btree ("products_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "categories_parent_idx" ON "categories" USING btree ("parent_id");
  CREATE INDEX "categories_seo_seo_image_idx" ON "categories" USING btree ("seo_image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "brands_slug_idx" ON "brands" USING btree ("slug");
  CREATE INDEX "brands_logo_idx" ON "brands" USING btree ("logo_id");
  CREATE INDEX "brands_seo_seo_image_idx" ON "brands" USING btree ("seo_image_id");
  CREATE INDEX "brands_updated_at_idx" ON "brands" USING btree ("updated_at");
  CREATE INDEX "brands_created_at_idx" ON "brands" USING btree ("created_at");
  CREATE INDEX "machines_variants_order_idx" ON "machines_variants" USING btree ("_order");
  CREATE INDEX "machines_variants_parent_id_idx" ON "machines_variants" USING btree ("_parent_id");
  CREATE INDEX "machines_faq_order_idx" ON "machines_faq" USING btree ("_order");
  CREATE INDEX "machines_faq_parent_id_idx" ON "machines_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "machines_slug_idx" ON "machines" USING btree ("slug");
  CREATE INDEX "machines_brand_idx" ON "machines" USING btree ("brand_id");
  CREATE INDEX "machines_image_idx" ON "machines" USING btree ("image_id");
  CREATE INDEX "machines_seo_seo_image_idx" ON "machines" USING btree ("seo_image_id");
  CREATE INDEX "machines_updated_at_idx" ON "machines" USING btree ("updated_at");
  CREATE INDEX "machines_created_at_idx" ON "machines" USING btree ("created_at");
  CREATE UNIQUE INDEX "destinations_slug_idx" ON "destinations" USING btree ("slug");
  CREATE INDEX "destinations_flag_idx" ON "destinations" USING btree ("flag_id");
  CREATE INDEX "destinations_seo_seo_image_idx" ON "destinations" USING btree ("seo_image_id");
  CREATE INDEX "destinations_updated_at_idx" ON "destinations" USING btree ("updated_at");
  CREATE INDEX "destinations_created_at_idx" ON "destinations" USING btree ("created_at");
  CREATE UNIQUE INDEX "guides_slug_idx" ON "guides" USING btree ("slug");
  CREATE INDEX "guides_image_idx" ON "guides" USING btree ("image_id");
  CREATE INDEX "guides_seo_seo_image_idx" ON "guides" USING btree ("seo_image_id");
  CREATE INDEX "guides_updated_at_idx" ON "guides" USING btree ("updated_at");
  CREATE INDEX "guides_created_at_idx" ON "guides" USING btree ("created_at");
  CREATE INDEX "guides__status_idx" ON "guides" USING btree ("_status");
  CREATE INDEX "_guides_v_parent_idx" ON "_guides_v" USING btree ("parent_id");
  CREATE INDEX "_guides_v_version_version_slug_idx" ON "_guides_v" USING btree ("version_slug");
  CREATE INDEX "_guides_v_version_version_image_idx" ON "_guides_v" USING btree ("version_image_id");
  CREATE INDEX "_guides_v_version_seo_version_seo_image_idx" ON "_guides_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_guides_v_version_version_updated_at_idx" ON "_guides_v" USING btree ("version_updated_at");
  CREATE INDEX "_guides_v_version_version_created_at_idx" ON "_guides_v" USING btree ("version_created_at");
  CREATE INDEX "_guides_v_version_version__status_idx" ON "_guides_v" USING btree ("version__status");
  CREATE INDEX "_guides_v_created_at_idx" ON "_guides_v" USING btree ("created_at");
  CREATE INDEX "_guides_v_updated_at_idx" ON "_guides_v" USING btree ("updated_at");
  CREATE INDEX "_guides_v_latest_idx" ON "_guides_v" USING btree ("latest");
  CREATE INDEX "_guides_v_autosave_idx" ON "_guides_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "certificates_slug_idx" ON "certificates" USING btree ("slug");
  CREATE INDEX "certificates_image_idx" ON "certificates" USING btree ("image_id");
  CREATE INDEX "certificates_seo_seo_image_idx" ON "certificates" USING btree ("seo_image_id");
  CREATE INDEX "certificates_updated_at_idx" ON "certificates" USING btree ("updated_at");
  CREATE INDEX "certificates_created_at_idx" ON "certificates" USING btree ("created_at");
  CREATE INDEX "pages_blocks_hero_items_order_idx" ON "pages_blocks_hero_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_items_parent_id_idx" ON "pages_blocks_hero_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_items_image_idx" ON "pages_blocks_hero_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_search_hero_items_order_idx" ON "pages_blocks_search_hero_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_search_hero_items_parent_id_idx" ON "pages_blocks_search_hero_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_search_hero_items_image_idx" ON "pages_blocks_search_hero_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_search_hero_order_idx" ON "pages_blocks_search_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_search_hero_parent_id_idx" ON "pages_blocks_search_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_search_hero_path_idx" ON "pages_blocks_search_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_search_hero_image_idx" ON "pages_blocks_search_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_quick_links_items_order_idx" ON "pages_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_items_parent_id_idx" ON "pages_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_items_image_idx" ON "pages_blocks_quick_links_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_quick_links_order_idx" ON "pages_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_parent_id_idx" ON "pages_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_path_idx" ON "pages_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "pages_blocks_quick_links_image_idx" ON "pages_blocks_quick_links" USING btree ("image_id");
  CREATE INDEX "pages_blocks_marquee_items_order_idx" ON "pages_blocks_marquee_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_items_parent_id_idx" ON "pages_blocks_marquee_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_items_image_idx" ON "pages_blocks_marquee_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_marquee_order_idx" ON "pages_blocks_marquee" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_parent_id_idx" ON "pages_blocks_marquee" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_path_idx" ON "pages_blocks_marquee" USING btree ("_path");
  CREATE INDEX "pages_blocks_marquee_image_idx" ON "pages_blocks_marquee" USING btree ("image_id");
  CREATE INDEX "pages_blocks_trust_badges_items_order_idx" ON "pages_blocks_trust_badges_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_badges_items_parent_id_idx" ON "pages_blocks_trust_badges_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_badges_items_image_idx" ON "pages_blocks_trust_badges_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_trust_badges_order_idx" ON "pages_blocks_trust_badges" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_badges_parent_id_idx" ON "pages_blocks_trust_badges" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_badges_path_idx" ON "pages_blocks_trust_badges" USING btree ("_path");
  CREATE INDEX "pages_blocks_trust_badges_image_idx" ON "pages_blocks_trust_badges" USING btree ("image_id");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_items_order_idx" ON "pages_blocks_whats_app_photo_c_t_a_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_items_parent_id_idx" ON "pages_blocks_whats_app_photo_c_t_a_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_items_image_idx" ON "pages_blocks_whats_app_photo_c_t_a_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_order_idx" ON "pages_blocks_whats_app_photo_c_t_a" USING btree ("_order");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_parent_id_idx" ON "pages_blocks_whats_app_photo_c_t_a" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_path_idx" ON "pages_blocks_whats_app_photo_c_t_a" USING btree ("_path");
  CREATE INDEX "pages_blocks_whats_app_photo_c_t_a_image_idx" ON "pages_blocks_whats_app_photo_c_t_a" USING btree ("image_id");
  CREATE INDEX "pages_blocks_product_grid_items_order_idx" ON "pages_blocks_product_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_grid_items_parent_id_idx" ON "pages_blocks_product_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_grid_items_image_idx" ON "pages_blocks_product_grid_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_product_grid_order_idx" ON "pages_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_grid_parent_id_idx" ON "pages_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_grid_path_idx" ON "pages_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_grid_image_idx" ON "pages_blocks_product_grid" USING btree ("image_id");
  CREATE INDEX "pages_blocks_product_grid_category_idx" ON "pages_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "pages_blocks_product_grid_machine_idx" ON "pages_blocks_product_grid" USING btree ("machine_id");
  CREATE INDEX "pages_blocks_machine_grid_items_order_idx" ON "pages_blocks_machine_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_machine_grid_items_parent_id_idx" ON "pages_blocks_machine_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_machine_grid_items_image_idx" ON "pages_blocks_machine_grid_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_machine_grid_order_idx" ON "pages_blocks_machine_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_machine_grid_parent_id_idx" ON "pages_blocks_machine_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_machine_grid_path_idx" ON "pages_blocks_machine_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_machine_grid_image_idx" ON "pages_blocks_machine_grid" USING btree ("image_id");
  CREATE INDEX "pages_blocks_category_grid_items_order_idx" ON "pages_blocks_category_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_grid_items_parent_id_idx" ON "pages_blocks_category_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_grid_items_image_idx" ON "pages_blocks_category_grid_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_category_grid_order_idx" ON "pages_blocks_category_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_grid_parent_id_idx" ON "pages_blocks_category_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_grid_path_idx" ON "pages_blocks_category_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_category_grid_image_idx" ON "pages_blocks_category_grid" USING btree ("image_id");
  CREATE INDEX "pages_blocks_export_network_items_order_idx" ON "pages_blocks_export_network_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_export_network_items_parent_id_idx" ON "pages_blocks_export_network_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_export_network_items_image_idx" ON "pages_blocks_export_network_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_export_network_order_idx" ON "pages_blocks_export_network" USING btree ("_order");
  CREATE INDEX "pages_blocks_export_network_parent_id_idx" ON "pages_blocks_export_network" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_export_network_path_idx" ON "pages_blocks_export_network" USING btree ("_path");
  CREATE INDEX "pages_blocks_export_network_image_idx" ON "pages_blocks_export_network" USING btree ("image_id");
  CREATE INDEX "pages_blocks_capabilities_items_order_idx" ON "pages_blocks_capabilities_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_capabilities_items_parent_id_idx" ON "pages_blocks_capabilities_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_capabilities_items_image_idx" ON "pages_blocks_capabilities_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_capabilities_order_idx" ON "pages_blocks_capabilities" USING btree ("_order");
  CREATE INDEX "pages_blocks_capabilities_parent_id_idx" ON "pages_blocks_capabilities" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_capabilities_path_idx" ON "pages_blocks_capabilities" USING btree ("_path");
  CREATE INDEX "pages_blocks_capabilities_image_idx" ON "pages_blocks_capabilities" USING btree ("image_id");
  CREATE INDEX "pages_blocks_stats_items_order_idx" ON "pages_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_items_parent_id_idx" ON "pages_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_items_image_idx" ON "pages_blocks_stats_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_image_idx" ON "pages_blocks_stats" USING btree ("image_id");
  CREATE INDEX "pages_blocks_guides_teaser_items_order_idx" ON "pages_blocks_guides_teaser_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_guides_teaser_items_parent_id_idx" ON "pages_blocks_guides_teaser_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guides_teaser_items_image_idx" ON "pages_blocks_guides_teaser_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_guides_teaser_order_idx" ON "pages_blocks_guides_teaser" USING btree ("_order");
  CREATE INDEX "pages_blocks_guides_teaser_parent_id_idx" ON "pages_blocks_guides_teaser" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guides_teaser_path_idx" ON "pages_blocks_guides_teaser" USING btree ("_path");
  CREATE INDEX "pages_blocks_guides_teaser_image_idx" ON "pages_blocks_guides_teaser" USING btree ("image_id");
  CREATE INDEX "pages_blocks_certificates_items_order_idx" ON "pages_blocks_certificates_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_certificates_items_parent_id_idx" ON "pages_blocks_certificates_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certificates_items_image_idx" ON "pages_blocks_certificates_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_certificates_order_idx" ON "pages_blocks_certificates" USING btree ("_order");
  CREATE INDEX "pages_blocks_certificates_parent_id_idx" ON "pages_blocks_certificates" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certificates_path_idx" ON "pages_blocks_certificates" USING btree ("_path");
  CREATE INDEX "pages_blocks_certificates_image_idx" ON "pages_blocks_certificates" USING btree ("image_id");
  CREATE INDEX "pages_blocks_cta_band_items_order_idx" ON "pages_blocks_cta_band_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_band_items_parent_id_idx" ON "pages_blocks_cta_band_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_band_items_image_idx" ON "pages_blocks_cta_band_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_cta_band_order_idx" ON "pages_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_band_parent_id_idx" ON "pages_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_band_path_idx" ON "pages_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_band_image_idx" ON "pages_blocks_cta_band" USING btree ("image_id");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_items_image_idx" ON "pages_blocks_faq_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_image_idx" ON "pages_blocks_faq" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_text_items_order_idx" ON "pages_blocks_image_text_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_text_items_parent_id_idx" ON "pages_blocks_image_text_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_text_items_image_idx" ON "pages_blocks_image_text_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_text_order_idx" ON "pages_blocks_image_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_text_parent_id_idx" ON "pages_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_text_path_idx" ON "pages_blocks_image_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_text_image_idx" ON "pages_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "pages_blocks_rich_text_items_order_idx" ON "pages_blocks_rich_text_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_items_parent_id_idx" ON "pages_blocks_rich_text_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_items_image_idx" ON "pages_blocks_rich_text_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_image_idx" ON "pages_blocks_rich_text" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_items_order_idx" ON "pages_blocks_gallery_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_items_parent_id_idx" ON "pages_blocks_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_items_image_idx" ON "pages_blocks_gallery_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_gallery_image_idx" ON "pages_blocks_gallery" USING btree ("image_id");
  CREATE INDEX "pages_blocks_steps_items_order_idx" ON "pages_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_items_parent_id_idx" ON "pages_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_items_image_idx" ON "pages_blocks_steps_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_steps_order_idx" ON "pages_blocks_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_parent_id_idx" ON "pages_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_path_idx" ON "pages_blocks_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_steps_image_idx" ON "pages_blocks_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_divider_items_order_idx" ON "pages_blocks_divider_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_divider_items_parent_id_idx" ON "pages_blocks_divider_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_divider_items_image_idx" ON "pages_blocks_divider_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_divider_order_idx" ON "pages_blocks_divider" USING btree ("_order");
  CREATE INDEX "pages_blocks_divider_parent_id_idx" ON "pages_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_divider_path_idx" ON "pages_blocks_divider" USING btree ("_path");
  CREATE INDEX "pages_blocks_divider_image_idx" ON "pages_blocks_divider" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_seo_seo_image_idx" ON "pages" USING btree ("seo_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id");
  CREATE INDEX "_pages_v_blocks_hero_items_order_idx" ON "_pages_v_blocks_hero_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_items_parent_id_idx" ON "_pages_v_blocks_hero_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_items_image_idx" ON "_pages_v_blocks_hero_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_search_hero_items_order_idx" ON "_pages_v_blocks_search_hero_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_search_hero_items_parent_id_idx" ON "_pages_v_blocks_search_hero_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_search_hero_items_image_idx" ON "_pages_v_blocks_search_hero_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_search_hero_order_idx" ON "_pages_v_blocks_search_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_search_hero_parent_id_idx" ON "_pages_v_blocks_search_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_search_hero_path_idx" ON "_pages_v_blocks_search_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_search_hero_image_idx" ON "_pages_v_blocks_search_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_quick_links_items_order_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_items_parent_id_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_items_image_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_quick_links_order_idx" ON "_pages_v_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_parent_id_idx" ON "_pages_v_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_path_idx" ON "_pages_v_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_quick_links_image_idx" ON "_pages_v_blocks_quick_links" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_marquee_items_order_idx" ON "_pages_v_blocks_marquee_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_items_parent_id_idx" ON "_pages_v_blocks_marquee_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_items_image_idx" ON "_pages_v_blocks_marquee_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_marquee_order_idx" ON "_pages_v_blocks_marquee" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_parent_id_idx" ON "_pages_v_blocks_marquee" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_path_idx" ON "_pages_v_blocks_marquee" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_marquee_image_idx" ON "_pages_v_blocks_marquee" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_trust_badges_items_order_idx" ON "_pages_v_blocks_trust_badges_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_trust_badges_items_parent_id_idx" ON "_pages_v_blocks_trust_badges_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_trust_badges_items_image_idx" ON "_pages_v_blocks_trust_badges_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_trust_badges_order_idx" ON "_pages_v_blocks_trust_badges" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_trust_badges_parent_id_idx" ON "_pages_v_blocks_trust_badges" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_trust_badges_path_idx" ON "_pages_v_blocks_trust_badges" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_trust_badges_image_idx" ON "_pages_v_blocks_trust_badges" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_items_order_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_items_parent_id_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_items_image_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_order_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_parent_id_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_path_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_whats_app_photo_c_t_a_image_idx" ON "_pages_v_blocks_whats_app_photo_c_t_a" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_product_grid_items_order_idx" ON "_pages_v_blocks_product_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_grid_items_parent_id_idx" ON "_pages_v_blocks_product_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_grid_items_image_idx" ON "_pages_v_blocks_product_grid_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_product_grid_order_idx" ON "_pages_v_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_grid_parent_id_idx" ON "_pages_v_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_grid_path_idx" ON "_pages_v_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_product_grid_image_idx" ON "_pages_v_blocks_product_grid" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_product_grid_category_idx" ON "_pages_v_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_product_grid_machine_idx" ON "_pages_v_blocks_product_grid" USING btree ("machine_id");
  CREATE INDEX "_pages_v_blocks_machine_grid_items_order_idx" ON "_pages_v_blocks_machine_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_machine_grid_items_parent_id_idx" ON "_pages_v_blocks_machine_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_machine_grid_items_image_idx" ON "_pages_v_blocks_machine_grid_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_machine_grid_order_idx" ON "_pages_v_blocks_machine_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_machine_grid_parent_id_idx" ON "_pages_v_blocks_machine_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_machine_grid_path_idx" ON "_pages_v_blocks_machine_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_machine_grid_image_idx" ON "_pages_v_blocks_machine_grid" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_category_grid_items_order_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_category_grid_items_parent_id_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_items_image_idx" ON "_pages_v_blocks_category_grid_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_category_grid_order_idx" ON "_pages_v_blocks_category_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_category_grid_parent_id_idx" ON "_pages_v_blocks_category_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_category_grid_path_idx" ON "_pages_v_blocks_category_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_category_grid_image_idx" ON "_pages_v_blocks_category_grid" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_export_network_items_order_idx" ON "_pages_v_blocks_export_network_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_export_network_items_parent_id_idx" ON "_pages_v_blocks_export_network_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_export_network_items_image_idx" ON "_pages_v_blocks_export_network_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_export_network_order_idx" ON "_pages_v_blocks_export_network" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_export_network_parent_id_idx" ON "_pages_v_blocks_export_network" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_export_network_path_idx" ON "_pages_v_blocks_export_network" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_export_network_image_idx" ON "_pages_v_blocks_export_network" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_capabilities_items_order_idx" ON "_pages_v_blocks_capabilities_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_capabilities_items_parent_id_idx" ON "_pages_v_blocks_capabilities_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_capabilities_items_image_idx" ON "_pages_v_blocks_capabilities_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_capabilities_order_idx" ON "_pages_v_blocks_capabilities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_capabilities_parent_id_idx" ON "_pages_v_blocks_capabilities" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_capabilities_path_idx" ON "_pages_v_blocks_capabilities" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_capabilities_image_idx" ON "_pages_v_blocks_capabilities" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_stats_items_order_idx" ON "_pages_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_items_parent_id_idx" ON "_pages_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_items_image_idx" ON "_pages_v_blocks_stats_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_stats_order_idx" ON "_pages_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_parent_id_idx" ON "_pages_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_path_idx" ON "_pages_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stats_image_idx" ON "_pages_v_blocks_stats" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_guides_teaser_items_order_idx" ON "_pages_v_blocks_guides_teaser_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guides_teaser_items_parent_id_idx" ON "_pages_v_blocks_guides_teaser_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guides_teaser_items_image_idx" ON "_pages_v_blocks_guides_teaser_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_guides_teaser_order_idx" ON "_pages_v_blocks_guides_teaser" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guides_teaser_parent_id_idx" ON "_pages_v_blocks_guides_teaser" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guides_teaser_path_idx" ON "_pages_v_blocks_guides_teaser" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_guides_teaser_image_idx" ON "_pages_v_blocks_guides_teaser" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_certificates_items_order_idx" ON "_pages_v_blocks_certificates_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certificates_items_parent_id_idx" ON "_pages_v_blocks_certificates_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certificates_items_image_idx" ON "_pages_v_blocks_certificates_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_certificates_order_idx" ON "_pages_v_blocks_certificates" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certificates_parent_id_idx" ON "_pages_v_blocks_certificates" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certificates_path_idx" ON "_pages_v_blocks_certificates" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_certificates_image_idx" ON "_pages_v_blocks_certificates" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_cta_band_items_order_idx" ON "_pages_v_blocks_cta_band_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_band_items_parent_id_idx" ON "_pages_v_blocks_cta_band_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_band_items_image_idx" ON "_pages_v_blocks_cta_band_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_cta_band_order_idx" ON "_pages_v_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_band_parent_id_idx" ON "_pages_v_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_band_path_idx" ON "_pages_v_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_band_image_idx" ON "_pages_v_blocks_cta_band" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_image_idx" ON "_pages_v_blocks_faq_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_image_idx" ON "_pages_v_blocks_faq" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_text_items_order_idx" ON "_pages_v_blocks_image_text_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_text_items_parent_id_idx" ON "_pages_v_blocks_image_text_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_text_items_image_idx" ON "_pages_v_blocks_image_text_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_text_order_idx" ON "_pages_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_text_parent_id_idx" ON "_pages_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_text_path_idx" ON "_pages_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_text_image_idx" ON "_pages_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_rich_text_items_order_idx" ON "_pages_v_blocks_rich_text_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_items_parent_id_idx" ON "_pages_v_blocks_rich_text_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_items_image_idx" ON "_pages_v_blocks_rich_text_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_image_idx" ON "_pages_v_blocks_rich_text" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_items_order_idx" ON "_pages_v_blocks_gallery_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_items_parent_id_idx" ON "_pages_v_blocks_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_items_image_idx" ON "_pages_v_blocks_gallery_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_gallery_image_idx" ON "_pages_v_blocks_gallery" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_steps_items_order_idx" ON "_pages_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_items_parent_id_idx" ON "_pages_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_items_image_idx" ON "_pages_v_blocks_steps_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_steps_order_idx" ON "_pages_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_parent_id_idx" ON "_pages_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_path_idx" ON "_pages_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_steps_image_idx" ON "_pages_v_blocks_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_divider_items_order_idx" ON "_pages_v_blocks_divider_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_divider_items_parent_id_idx" ON "_pages_v_blocks_divider_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_divider_items_image_idx" ON "_pages_v_blocks_divider_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_divider_order_idx" ON "_pages_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_divider_parent_id_idx" ON "_pages_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_divider_path_idx" ON "_pages_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_divider_image_idx" ON "_pages_v_blocks_divider" USING btree ("image_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_seo_version_seo_image_idx" ON "_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id");
  CREATE INDEX "inquiries_updated_at_idx" ON "inquiries" USING btree ("updated_at");
  CREATE INDEX "inquiries_created_at_idx" ON "inquiries" USING btree ("created_at");
  CREATE INDEX "rfqs_parts_order_idx" ON "rfqs_parts" USING btree ("_order");
  CREATE INDEX "rfqs_parts_parent_id_idx" ON "rfqs_parts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "rfqs_reference_idx" ON "rfqs" USING btree ("reference");
  CREATE INDEX "rfqs_updated_at_idx" ON "rfqs" USING btree ("updated_at");
  CREATE INDEX "rfqs_created_at_idx" ON "rfqs" USING btree ("created_at");
  CREATE INDEX "rfqs_rels_order_idx" ON "rfqs_rels" USING btree ("order");
  CREATE INDEX "rfqs_rels_parent_idx" ON "rfqs_rels" USING btree ("parent_id");
  CREATE INDEX "rfqs_rels_path_idx" ON "rfqs_rels" USING btree ("path");
  CREATE INDEX "rfqs_rels_rfq_files_id_idx" ON "rfqs_rels" USING btree ("rfq_files_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_rfq_files_id_idx" ON "payload_locked_documents_rels" USING btree ("rfq_files_id");
  CREATE INDEX "payload_locked_documents_rels_form_attempts_id_idx" ON "payload_locked_documents_rels" USING btree ("form_attempts_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_brands_id_idx" ON "payload_locked_documents_rels" USING btree ("brands_id");
  CREATE INDEX "payload_locked_documents_rels_machines_id_idx" ON "payload_locked_documents_rels" USING btree ("machines_id");
  CREATE INDEX "payload_locked_documents_rels_destinations_id_idx" ON "payload_locked_documents_rels" USING btree ("destinations_id");
  CREATE INDEX "payload_locked_documents_rels_guides_id_idx" ON "payload_locked_documents_rels" USING btree ("guides_id");
  CREATE INDEX "payload_locked_documents_rels_certificates_id_idx" ON "payload_locked_documents_rels" USING btree ("certificates_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_inquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("inquiries_id");
  CREATE INDEX "payload_locked_documents_rels_rfqs_id_idx" ON "payload_locked_documents_rels" USING btree ("rfqs_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_socials_order_idx" ON "site_settings_socials" USING btree ("_order");
  CREATE INDEX "site_settings_socials_parent_id_idx" ON "site_settings_socials" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_seo_seo_image_idx" ON "site_settings" USING btree ("seo_image_id");
  CREATE INDEX "header_links_children_order_idx" ON "header_links_children" USING btree ("_order");
  CREATE INDEX "header_links_children_parent_id_idx" ON "header_links_children" USING btree ("_parent_id");
  CREATE INDEX "header_links_order_idx" ON "header_links" USING btree ("_order");
  CREATE INDEX "header_links_parent_id_idx" ON "header_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "rfq_files" CASCADE;
  DROP TABLE "form_attempts" CASCADE;
  DROP TABLE "products_cross_reference_numbers" CASCADE;
  DROP TABLE "products_images" CASCADE;
  DROP TABLE "products_specifications" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "_products_v_version_cross_reference_numbers" CASCADE;
  DROP TABLE "_products_v_version_images" CASCADE;
  DROP TABLE "_products_v_version_specifications" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "_products_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "brands" CASCADE;
  DROP TABLE "machines_variants" CASCADE;
  DROP TABLE "machines_faq" CASCADE;
  DROP TABLE "machines" CASCADE;
  DROP TABLE "destinations" CASCADE;
  DROP TABLE "guides" CASCADE;
  DROP TABLE "_guides_v" CASCADE;
  DROP TABLE "certificates" CASCADE;
  DROP TABLE "pages_blocks_hero_items" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_search_hero_items" CASCADE;
  DROP TABLE "pages_blocks_search_hero" CASCADE;
  DROP TABLE "pages_blocks_quick_links_items" CASCADE;
  DROP TABLE "pages_blocks_quick_links" CASCADE;
  DROP TABLE "pages_blocks_marquee_items" CASCADE;
  DROP TABLE "pages_blocks_marquee" CASCADE;
  DROP TABLE "pages_blocks_trust_badges_items" CASCADE;
  DROP TABLE "pages_blocks_trust_badges" CASCADE;
  DROP TABLE "pages_blocks_whats_app_photo_c_t_a_items" CASCADE;
  DROP TABLE "pages_blocks_whats_app_photo_c_t_a" CASCADE;
  DROP TABLE "pages_blocks_product_grid_items" CASCADE;
  DROP TABLE "pages_blocks_product_grid" CASCADE;
  DROP TABLE "pages_blocks_machine_grid_items" CASCADE;
  DROP TABLE "pages_blocks_machine_grid" CASCADE;
  DROP TABLE "pages_blocks_category_grid_items" CASCADE;
  DROP TABLE "pages_blocks_category_grid" CASCADE;
  DROP TABLE "pages_blocks_export_network_items" CASCADE;
  DROP TABLE "pages_blocks_export_network" CASCADE;
  DROP TABLE "pages_blocks_capabilities_items" CASCADE;
  DROP TABLE "pages_blocks_capabilities" CASCADE;
  DROP TABLE "pages_blocks_stats_items" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_guides_teaser_items" CASCADE;
  DROP TABLE "pages_blocks_guides_teaser" CASCADE;
  DROP TABLE "pages_blocks_certificates_items" CASCADE;
  DROP TABLE "pages_blocks_certificates" CASCADE;
  DROP TABLE "pages_blocks_cta_band_items" CASCADE;
  DROP TABLE "pages_blocks_cta_band" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_image_text_items" CASCADE;
  DROP TABLE "pages_blocks_image_text" CASCADE;
  DROP TABLE "pages_blocks_rich_text_items" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_gallery_items" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_steps_items" CASCADE;
  DROP TABLE "pages_blocks_steps" CASCADE;
  DROP TABLE "pages_blocks_divider_items" CASCADE;
  DROP TABLE "pages_blocks_divider" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_items" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_search_hero_items" CASCADE;
  DROP TABLE "_pages_v_blocks_search_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee_items" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee" CASCADE;
  DROP TABLE "_pages_v_blocks_trust_badges_items" CASCADE;
  DROP TABLE "_pages_v_blocks_trust_badges" CASCADE;
  DROP TABLE "_pages_v_blocks_whats_app_photo_c_t_a_items" CASCADE;
  DROP TABLE "_pages_v_blocks_whats_app_photo_c_t_a" CASCADE;
  DROP TABLE "_pages_v_blocks_product_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_product_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_machine_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_machine_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_category_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_category_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_export_network_items" CASCADE;
  DROP TABLE "_pages_v_blocks_export_network" CASCADE;
  DROP TABLE "_pages_v_blocks_capabilities_items" CASCADE;
  DROP TABLE "_pages_v_blocks_capabilities" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_guides_teaser_items" CASCADE;
  DROP TABLE "_pages_v_blocks_guides_teaser" CASCADE;
  DROP TABLE "_pages_v_blocks_certificates_items" CASCADE;
  DROP TABLE "_pages_v_blocks_certificates" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_band_items" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_band" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_image_text_items" CASCADE;
  DROP TABLE "_pages_v_blocks_image_text" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_items" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_items" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_steps_items" CASCADE;
  DROP TABLE "_pages_v_blocks_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_divider_items" CASCADE;
  DROP TABLE "_pages_v_blocks_divider" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "inquiries" CASCADE;
  DROP TABLE "rfqs_parts" CASCADE;
  DROP TABLE "rfqs" CASCADE;
  DROP TABLE "rfqs_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_socials" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "header_links_children" CASCADE;
  DROP TABLE "header_links" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "theme" CASCADE;
  DROP TABLE "announcement" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_products_condition";
  DROP TYPE "public"."enum_products_availability";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum__products_v_version_condition";
  DROP TYPE "public"."enum__products_v_version_availability";
  DROP TYPE "public"."enum__products_v_version_status";
  DROP TYPE "public"."enum_guides_status";
  DROP TYPE "public"."enum__guides_v_version_status";
  DROP TYPE "public"."enum_pages_blocks_hero_background";
  DROP TYPE "public"."enum_pages_blocks_hero_padding";
  DROP TYPE "public"."enum_pages_blocks_hero_width";
  DROP TYPE "public"."enum_pages_blocks_hero_entrance";
  DROP TYPE "public"."enum_pages_blocks_search_hero_background";
  DROP TYPE "public"."enum_pages_blocks_search_hero_padding";
  DROP TYPE "public"."enum_pages_blocks_search_hero_width";
  DROP TYPE "public"."enum_pages_blocks_search_hero_entrance";
  DROP TYPE "public"."enum_pages_blocks_quick_links_background";
  DROP TYPE "public"."enum_pages_blocks_quick_links_padding";
  DROP TYPE "public"."enum_pages_blocks_quick_links_width";
  DROP TYPE "public"."enum_pages_blocks_quick_links_entrance";
  DROP TYPE "public"."enum_pages_blocks_marquee_background";
  DROP TYPE "public"."enum_pages_blocks_marquee_padding";
  DROP TYPE "public"."enum_pages_blocks_marquee_width";
  DROP TYPE "public"."enum_pages_blocks_marquee_entrance";
  DROP TYPE "public"."enum_pages_blocks_trust_badges_background";
  DROP TYPE "public"."enum_pages_blocks_trust_badges_padding";
  DROP TYPE "public"."enum_pages_blocks_trust_badges_width";
  DROP TYPE "public"."enum_pages_blocks_trust_badges_entrance";
  DROP TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_background";
  DROP TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_padding";
  DROP TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_width";
  DROP TYPE "public"."enum_pages_blocks_whats_app_photo_c_t_a_entrance";
  DROP TYPE "public"."enum_pages_blocks_product_grid_source";
  DROP TYPE "public"."enum_pages_blocks_product_grid_background";
  DROP TYPE "public"."enum_pages_blocks_product_grid_padding";
  DROP TYPE "public"."enum_pages_blocks_product_grid_width";
  DROP TYPE "public"."enum_pages_blocks_product_grid_entrance";
  DROP TYPE "public"."enum_pages_blocks_machine_grid_background";
  DROP TYPE "public"."enum_pages_blocks_machine_grid_padding";
  DROP TYPE "public"."enum_pages_blocks_machine_grid_width";
  DROP TYPE "public"."enum_pages_blocks_machine_grid_entrance";
  DROP TYPE "public"."enum_pages_blocks_category_grid_background";
  DROP TYPE "public"."enum_pages_blocks_category_grid_padding";
  DROP TYPE "public"."enum_pages_blocks_category_grid_width";
  DROP TYPE "public"."enum_pages_blocks_category_grid_entrance";
  DROP TYPE "public"."enum_pages_blocks_export_network_background";
  DROP TYPE "public"."enum_pages_blocks_export_network_padding";
  DROP TYPE "public"."enum_pages_blocks_export_network_width";
  DROP TYPE "public"."enum_pages_blocks_export_network_entrance";
  DROP TYPE "public"."enum_pages_blocks_capabilities_background";
  DROP TYPE "public"."enum_pages_blocks_capabilities_padding";
  DROP TYPE "public"."enum_pages_blocks_capabilities_width";
  DROP TYPE "public"."enum_pages_blocks_capabilities_entrance";
  DROP TYPE "public"."enum_pages_blocks_stats_background";
  DROP TYPE "public"."enum_pages_blocks_stats_padding";
  DROP TYPE "public"."enum_pages_blocks_stats_width";
  DROP TYPE "public"."enum_pages_blocks_stats_entrance";
  DROP TYPE "public"."enum_pages_blocks_guides_teaser_background";
  DROP TYPE "public"."enum_pages_blocks_guides_teaser_padding";
  DROP TYPE "public"."enum_pages_blocks_guides_teaser_width";
  DROP TYPE "public"."enum_pages_blocks_guides_teaser_entrance";
  DROP TYPE "public"."enum_pages_blocks_certificates_background";
  DROP TYPE "public"."enum_pages_blocks_certificates_padding";
  DROP TYPE "public"."enum_pages_blocks_certificates_width";
  DROP TYPE "public"."enum_pages_blocks_certificates_entrance";
  DROP TYPE "public"."enum_pages_blocks_cta_band_background";
  DROP TYPE "public"."enum_pages_blocks_cta_band_padding";
  DROP TYPE "public"."enum_pages_blocks_cta_band_width";
  DROP TYPE "public"."enum_pages_blocks_cta_band_entrance";
  DROP TYPE "public"."enum_pages_blocks_faq_background";
  DROP TYPE "public"."enum_pages_blocks_faq_padding";
  DROP TYPE "public"."enum_pages_blocks_faq_width";
  DROP TYPE "public"."enum_pages_blocks_faq_entrance";
  DROP TYPE "public"."enum_pages_blocks_image_text_background";
  DROP TYPE "public"."enum_pages_blocks_image_text_padding";
  DROP TYPE "public"."enum_pages_blocks_image_text_width";
  DROP TYPE "public"."enum_pages_blocks_image_text_entrance";
  DROP TYPE "public"."enum_pages_blocks_rich_text_background";
  DROP TYPE "public"."enum_pages_blocks_rich_text_padding";
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  DROP TYPE "public"."enum_pages_blocks_rich_text_entrance";
  DROP TYPE "public"."enum_pages_blocks_gallery_background";
  DROP TYPE "public"."enum_pages_blocks_gallery_padding";
  DROP TYPE "public"."enum_pages_blocks_gallery_width";
  DROP TYPE "public"."enum_pages_blocks_gallery_entrance";
  DROP TYPE "public"."enum_pages_blocks_steps_background";
  DROP TYPE "public"."enum_pages_blocks_steps_padding";
  DROP TYPE "public"."enum_pages_blocks_steps_width";
  DROP TYPE "public"."enum_pages_blocks_steps_entrance";
  DROP TYPE "public"."enum_pages_blocks_divider_background";
  DROP TYPE "public"."enum_pages_blocks_divider_padding";
  DROP TYPE "public"."enum_pages_blocks_divider_width";
  DROP TYPE "public"."enum_pages_blocks_divider_entrance";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_background";
  DROP TYPE "public"."enum__pages_v_blocks_hero_padding";
  DROP TYPE "public"."enum__pages_v_blocks_hero_width";
  DROP TYPE "public"."enum__pages_v_blocks_hero_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_search_hero_background";
  DROP TYPE "public"."enum__pages_v_blocks_search_hero_padding";
  DROP TYPE "public"."enum__pages_v_blocks_search_hero_width";
  DROP TYPE "public"."enum__pages_v_blocks_search_hero_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_background";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_padding";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_width";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_background";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_padding";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_width";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_trust_badges_background";
  DROP TYPE "public"."enum__pages_v_blocks_trust_badges_padding";
  DROP TYPE "public"."enum__pages_v_blocks_trust_badges_width";
  DROP TYPE "public"."enum__pages_v_blocks_trust_badges_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_background";
  DROP TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_padding";
  DROP TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_width";
  DROP TYPE "public"."enum__pages_v_blocks_whats_app_photo_c_t_a_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_source";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_background";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_padding";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_width";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_machine_grid_background";
  DROP TYPE "public"."enum__pages_v_blocks_machine_grid_padding";
  DROP TYPE "public"."enum__pages_v_blocks_machine_grid_width";
  DROP TYPE "public"."enum__pages_v_blocks_machine_grid_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_background";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_padding";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_width";
  DROP TYPE "public"."enum__pages_v_blocks_category_grid_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_export_network_background";
  DROP TYPE "public"."enum__pages_v_blocks_export_network_padding";
  DROP TYPE "public"."enum__pages_v_blocks_export_network_width";
  DROP TYPE "public"."enum__pages_v_blocks_export_network_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_capabilities_background";
  DROP TYPE "public"."enum__pages_v_blocks_capabilities_padding";
  DROP TYPE "public"."enum__pages_v_blocks_capabilities_width";
  DROP TYPE "public"."enum__pages_v_blocks_capabilities_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_stats_background";
  DROP TYPE "public"."enum__pages_v_blocks_stats_padding";
  DROP TYPE "public"."enum__pages_v_blocks_stats_width";
  DROP TYPE "public"."enum__pages_v_blocks_stats_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_guides_teaser_background";
  DROP TYPE "public"."enum__pages_v_blocks_guides_teaser_padding";
  DROP TYPE "public"."enum__pages_v_blocks_guides_teaser_width";
  DROP TYPE "public"."enum__pages_v_blocks_guides_teaser_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_certificates_background";
  DROP TYPE "public"."enum__pages_v_blocks_certificates_padding";
  DROP TYPE "public"."enum__pages_v_blocks_certificates_width";
  DROP TYPE "public"."enum__pages_v_blocks_certificates_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_cta_band_background";
  DROP TYPE "public"."enum__pages_v_blocks_cta_band_padding";
  DROP TYPE "public"."enum__pages_v_blocks_cta_band_width";
  DROP TYPE "public"."enum__pages_v_blocks_cta_band_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_faq_background";
  DROP TYPE "public"."enum__pages_v_blocks_faq_padding";
  DROP TYPE "public"."enum__pages_v_blocks_faq_width";
  DROP TYPE "public"."enum__pages_v_blocks_faq_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_background";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_padding";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_width";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_background";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_padding";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_background";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_padding";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_width";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_steps_background";
  DROP TYPE "public"."enum__pages_v_blocks_steps_padding";
  DROP TYPE "public"."enum__pages_v_blocks_steps_width";
  DROP TYPE "public"."enum__pages_v_blocks_steps_entrance";
  DROP TYPE "public"."enum__pages_v_blocks_divider_background";
  DROP TYPE "public"."enum__pages_v_blocks_divider_padding";
  DROP TYPE "public"."enum__pages_v_blocks_divider_width";
  DROP TYPE "public"."enum__pages_v_blocks_divider_entrance";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_inquiries_subject";
  DROP TYPE "public"."enum_inquiries_status";
  DROP TYPE "public"."enum_rfqs_status";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";`)
}
