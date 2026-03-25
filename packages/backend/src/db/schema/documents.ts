import { pgTable, uuid, varchar, text, boolean, timestamp, date, pgEnum } from 'drizzle-orm/pg-core';
import { agents } from './agents.js';
import { users } from './users.js';

export const documentTypeEnum = pgEnum('document_type', [
  'id',
  'certification',
  'address_proof',
  'board_resolution',
  'selfie',
]);

export const documentStatusEnum = pgEnum('document_status', ['pending', 'approved', 'rejected']);

export const documents = pgTable('documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),
  documentType: documentTypeEnum('document_type').notNull(),
  fileUrl: varchar('file_url', { length: 500 }).notNull(),
  fileName: varchar('file_name', { length: 255 }).notNull(),
  mimeType: varchar('mime_type', { length: 100 }).notNull(),
  status: documentStatusEnum('status').notNull().default('pending'),
  expiryDate: date('expiry_date'),
  expiryReminderSent: boolean('expiry_reminder_sent').notNull().default(false),
  reviewedBy: uuid('reviewed_by').references(() => users.id),
  reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
  reviewNote: text('review_note'),
  uploadedAt: timestamp('uploaded_at', { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});
