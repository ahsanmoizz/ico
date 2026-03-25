import { pgTable, uuid, text, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { messageRecipients } from './message-recipients.js';
import { agents } from './agents.js';

export const contactTypeEnum = pgEnum('contact_type', ['spoken', 'email', 'whatsapp', 'other']);

export const notes = pgTable('notes', {
  id: uuid('id').primaryKey().defaultRandom(),
  messageRecipientId: uuid('message_recipient_id')
    .notNull()
    .references(() => messageRecipients.id),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),
  noteText: text('note_text').notNull(),
  contactType: contactTypeEnum('contact_type').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
