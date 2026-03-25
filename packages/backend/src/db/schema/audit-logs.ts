import { pgTable, uuid, text, varchar, jsonb, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users.js';

/**
 * Audit logs table — APPEND ONLY.
 * No update or delete operations should ever be performed on this table.
 * This provides a tamper-evident trail of all system actions.
 */
export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id),
  action: text('action').notNull(),
  entityType: varchar('entity_type', { length: 100 }).notNull(),
  entityId: uuid('entity_id'),
  oldValue: jsonb('old_value'),
  newValue: jsonb('new_value'),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: text('user_agent'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
