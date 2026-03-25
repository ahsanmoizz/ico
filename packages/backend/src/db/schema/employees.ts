import { pgTable, uuid, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { users } from './users.js';

export const employeeStatusEnum = pgEnum('employee_status', ['active', 'paused', 'hibernated']);

export const employees = pgTable('employees', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id),
  invitedByAdminId: uuid('invited_by_admin_id')
    .notNull()
    .references(() => users.id),

  // Permissions
  canVerifyDocuments: boolean('can_verify_documents').notNull().default(false),
  canApproveAgents: boolean('can_approve_agents').notNull().default(false),
  canAcceptVideoQueue: boolean('can_accept_video_queue').notNull().default(false),
  canCaptureVerificationImages: boolean('can_capture_verification_images').notNull().default(false),
  canModerateImages: boolean('can_moderate_images').notNull().default(false),

  status: employeeStatusEnum('status').notNull().default('active'),
  invitedAt: timestamp('invited_at', { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
