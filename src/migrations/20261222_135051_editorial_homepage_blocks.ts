import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`pages_blocks_how_it_works_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`kicker\` text,
  	\`title\` text,
  	\`body\` text,
  	\`media_id\` integer,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_how_it_works\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_how_it_works_steps_order_idx\` ON \`pages_blocks_how_it_works_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_how_it_works_steps_parent_id_idx\` ON \`pages_blocks_how_it_works_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_how_it_works_steps_media_idx\` ON \`pages_blocks_how_it_works_steps\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_how_it_works\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`anchor_id\` text,
  	\`eyebrow\` text DEFAULT 'How it works',
  	\`heading\` text DEFAULT 'Where does your bag go?',
  	\`body\` text DEFAULT 'The floor? The chair beside you? Your lap? There''s a better place for it.',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_how_it_works_order_idx\` ON \`pages_blocks_how_it_works\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_how_it_works_parent_id_idx\` ON \`pages_blocks_how_it_works\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_how_it_works_path_idx\` ON \`pages_blocks_how_it_works\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_lifestyle_gallery_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`media_id\` integer,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_lifestyle_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_lifestyle_gallery_images_order_idx\` ON \`pages_blocks_lifestyle_gallery_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_lifestyle_gallery_images_parent_id_idx\` ON \`pages_blocks_lifestyle_gallery_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_lifestyle_gallery_images_media_idx\` ON \`pages_blocks_lifestyle_gallery_images\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_lifestyle_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`anchor_id\` text,
  	\`eyebrow\` text DEFAULT 'In good company',
  	\`heading\` text DEFAULT 'For wherever life takes you.',
  	\`body\` text DEFAULT 'Coffee catch-ups. Dinner dates. Weekend escapes. One less thing to think about.',
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_lifestyle_gallery_order_idx\` ON \`pages_blocks_lifestyle_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_lifestyle_gallery_parent_id_idx\` ON \`pages_blocks_lifestyle_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_lifestyle_gallery_path_idx\` ON \`pages_blocks_lifestyle_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_whats_included_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages_blocks_whats_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_whats_included_items_order_idx\` ON \`pages_blocks_whats_included_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_whats_included_items_parent_id_idx\` ON \`pages_blocks_whats_included_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`pages_blocks_whats_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`anchor_id\` text,
  	\`eyebrow\` text DEFAULT 'In the box',
  	\`heading\` text DEFAULT 'It''s all in the details.',
  	\`body\` text DEFAULT 'Your handbag hook, protective pouch, microfibre cloth and instruction card.',
  	\`media_id\` integer,
  	\`enable_link\` integer DEFAULT false,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_url\` text,
  	\`link_label\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_blocks_whats_included_order_idx\` ON \`pages_blocks_whats_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_whats_included_parent_id_idx\` ON \`pages_blocks_whats_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_whats_included_path_idx\` ON \`pages_blocks_whats_included\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`pages_blocks_whats_included_media_idx\` ON \`pages_blocks_whats_included\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_how_it_works_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`kicker\` text,
  	\`title\` text,
  	\`body\` text,
  	\`media_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_how_it_works\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_how_it_works_steps_order_idx\` ON \`_pages_v_blocks_how_it_works_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_how_it_works_steps_parent_id_idx\` ON \`_pages_v_blocks_how_it_works_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_how_it_works_steps_media_idx\` ON \`_pages_v_blocks_how_it_works_steps\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_how_it_works\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`anchor_id\` text,
  	\`eyebrow\` text DEFAULT 'How it works',
  	\`heading\` text DEFAULT 'Where does your bag go?',
  	\`body\` text DEFAULT 'The floor? The chair beside you? Your lap? There''s a better place for it.',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_how_it_works_order_idx\` ON \`_pages_v_blocks_how_it_works\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_how_it_works_parent_id_idx\` ON \`_pages_v_blocks_how_it_works\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_how_it_works_path_idx\` ON \`_pages_v_blocks_how_it_works\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_lifestyle_gallery_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`media_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_lifestyle_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_lifestyle_gallery_images_order_idx\` ON \`_pages_v_blocks_lifestyle_gallery_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_lifestyle_gallery_images_parent_id_idx\` ON \`_pages_v_blocks_lifestyle_gallery_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_lifestyle_gallery_images_media_idx\` ON \`_pages_v_blocks_lifestyle_gallery_images\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_lifestyle_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`anchor_id\` text,
  	\`eyebrow\` text DEFAULT 'In good company',
  	\`heading\` text DEFAULT 'For wherever life takes you.',
  	\`body\` text DEFAULT 'Coffee catch-ups. Dinner dates. Weekend escapes. One less thing to think about.',
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_lifestyle_gallery_order_idx\` ON \`_pages_v_blocks_lifestyle_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_lifestyle_gallery_parent_id_idx\` ON \`_pages_v_blocks_lifestyle_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_lifestyle_gallery_path_idx\` ON \`_pages_v_blocks_lifestyle_gallery\` (\`_path\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_whats_included_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v_blocks_whats_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_whats_included_items_order_idx\` ON \`_pages_v_blocks_whats_included_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_whats_included_items_parent_id_idx\` ON \`_pages_v_blocks_whats_included_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_blocks_whats_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_path\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`anchor_id\` text,
  	\`eyebrow\` text DEFAULT 'In the box',
  	\`heading\` text DEFAULT 'It''s all in the details.',
  	\`body\` text DEFAULT 'Your handbag hook, protective pouch, microfibre cloth and instruction card.',
  	\`media_id\` integer,
  	\`enable_link\` integer DEFAULT false,
  	\`link_type\` text DEFAULT 'reference',
  	\`link_new_tab\` integer,
  	\`link_url\` text,
  	\`link_label\` text,
  	\`_uuid\` text,
  	\`block_name\` text,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_whats_included_order_idx\` ON \`_pages_v_blocks_whats_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_whats_included_parent_id_idx\` ON \`_pages_v_blocks_whats_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_whats_included_path_idx\` ON \`_pages_v_blocks_whats_included\` (\`_path\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_blocks_whats_included_media_idx\` ON \`_pages_v_blocks_whats_included\` (\`media_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`pages_blocks_how_it_works_steps\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_how_it_works\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_lifestyle_gallery_images\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_lifestyle_gallery\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_whats_included_items\`;`)
  await db.run(sql`DROP TABLE \`pages_blocks_whats_included\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_how_it_works_steps\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_how_it_works\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_lifestyle_gallery_images\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_lifestyle_gallery\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_whats_included_items\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_blocks_whats_included\`;`)
}
