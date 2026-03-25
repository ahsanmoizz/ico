import { pgTable, uuid, timestamp } from 'drizzle-orm/pg-core';
import { messages, messageStatusEnum } from './messages.js';
import { agents } from './agents.js';
import { users } from './users.js';

export const messageRecipients = pgTable('message_recipients', {
  id: uuid('id').primaryKey().defaultRandom(),
  messageId: uuid('message_id')
    .notNull()
    .references(() => messages.id),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),
  status: messageStatusEnum('status').notNull().default('unread'),
  readAt: timestamp('read_at', { withTimezone: true }),
  transferredBy: uuid('transferred_by').references(() => users.id),
  transferredAt: timestamp('transferred_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
