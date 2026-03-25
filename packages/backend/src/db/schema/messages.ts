import { pgTable, uuid, varchar, text, timestamp, pgEnum } from 'drizzle-orm/pg-core';

export const messageStatusEnum = pgEnum('message_status', [
  'unread',
  'read',
  'contacting',
  'contacted',
  'completed',
]);

export const messages = pgTable('messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  visitorIp: varchar('visitor_ip', { length: 45 }).notNull(),
  visitorCountry: varchar('visitor_country', { length: 100 }).notNull(),
  visitorWhatsapp: varchar('visitor_whatsapp', { length: 20 }),
  visitorEmail: varchar('visitor_email', { length: 255 }).notNull(),
  visitorLocation: text('visitor_location').notNull(),
  messageText: text('message_text').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
