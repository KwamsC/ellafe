import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_featured_product\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`product_id\` integer,
  	\`image_position\` text DEFAULT 'left',
  	\`block_name\` text,
  	FOREIGN KEY (\`product_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_featured_product_order_idx\` ON \`pages_blocks_featured_product\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_featured_product_parent_id_idx\` ON \`pages_blocks_featured_product\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_featured_product_path_idx\` ON \`pages_blocks_featured_product\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_featured_product_product_idx\` ON \`pages_blocks_featured_product\` (\`product_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_featured_product\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`product_id\` integer,
  	\`image_position\` text DEFAULT 'left',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`product_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_featured_product_order_idx\` ON \`_pages_v_blocks_featured_product\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_featured_product_parent_id_idx\` ON \`_pages_v_blocks_featured_product\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_featured_product_path_idx\` ON \`_pages_v_blocks_featured_product\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_featured_product_product_idx\` ON \`_pages_v_blocks_featured_product\` (\`product_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_legal_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_url\` text,
  	\`link_label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_legal_items_order_idx\` ON \`footer_legal_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_legal_items_parent_id_idx\` ON \`footer_legal_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_social_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`platform\` text NOT NULL,
  	\`url\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_social_items_order_idx\` ON \`footer_social_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_social_items_parent_id_idx\` ON \`footer_social_items\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`footer\` ADD \`brand_statement\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`pages_blocks_featured_product\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_featured_product\`;`)
  await db.run(sql`DROP TABLE \`footer_legal_items\`;`)
  await db.run(sql`DROP TABLE \`footer_social_items\`;`)
  await db.run(sql`ALTER TABLE \`footer\` DROP COLUMN \`brand_statement\`;`)
}
