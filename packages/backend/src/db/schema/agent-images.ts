import { pgTable, uuid, varchar, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { agents } from './agents.js';
import { users } from './users.js';

export const imageTypeEnum = pgEnum('image_type', ['profile', 'additional']);
export const imageStatusEnum = pgEnum('image_status', ['pending', 'approved', 'rejected']);

export const agentImages = pgTable('agent_images', {
  id: uuid('id').primaryKey().defaultRandom(),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),
  imageUrl: varchar('image_url', { length: 500 }).notNull(),
  imageType: imageTypeEnum('image_type').notNull(),
  status: imageStatusEnum('status').notNull().default('pending'),
  approvedBy: uuid('approved_by').references(() => users.id),
  approvedAt: timestamp('approved_at', { withTimezone: true }),
  isVisibleOnMap: boolean('is_visible_on_map').notNull().default(false),
  isVisibleOnList: boolean('is_visible_on_list').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});
