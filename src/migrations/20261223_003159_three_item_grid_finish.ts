import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_three_item_grid\` ADD \`anchor_id\` text;`)
  await db.run(
    sql`ALTER TABLE \`pages_blocks_three_item_grid\` ADD \`eyebrow\` text DEFAULT 'The collection';`,
  )
  await db.run(
    sql`ALTER TABLE \`pages_blocks_three_item_grid\` ADD \`heading\` text DEFAULT 'Find your finish.';`,
  )
  await db.run(
    sql`ALTER TABLE \`pages_blocks_three_item_grid\` ADD \`body\` text DEFAULT 'Three quiet finishes, each made to sit beautifully beside the bag you already love.';`,
  )
  await db.run(
    sql`ALTER TABLE \`pages_blocks_three_item_grid\` ADD \`cta_label\` text DEFAULT 'View finish';`,
  )
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` ADD \`anchor_id\` text;`)
  await db.run(
    sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` ADD \`eyebrow\` text DEFAULT 'The collection';`,
  )
  await db.run(
    sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` ADD \`heading\` text DEFAULT 'Find your finish.';`,
  )
  await db.run(
    sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` ADD \`body\` text DEFAULT 'Three quiet finishes, each made to sit beautifully beside the bag you already love.';`,
  )
  await db.run(
    sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` ADD \`cta_label\` text DEFAULT 'View finish';`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages_blocks_three_item_grid\` DROP COLUMN \`cta_label\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_three_item_grid\` DROP COLUMN \`body\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_three_item_grid\` DROP COLUMN \`heading\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_three_item_grid\` DROP COLUMN \`eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`pages_blocks_three_item_grid\` DROP COLUMN \`anchor_id\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` DROP COLUMN \`cta_label\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` DROP COLUMN \`body\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` DROP COLUMN \`heading\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` DROP COLUMN \`eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v_blocks_three_item_grid\` DROP COLUMN \`anchor_id\`;`)
}
