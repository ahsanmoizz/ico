import {
  pgTable,
  uuid,
  date,
  varchar,
  integer,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { agents } from './agents.js';
import { users } from './users.js';

export const verificationStatusEnum = pgEnum('verification_status', [
  'scheduled',
  'waiting',
  'in_progress',
  'completed',
  'cancelled',
  'rescheduled',
]);

export const verificationSchedules = pgTable('verification_schedules', {
  id: uuid('id').primaryKey().defaultRandom(),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),
  scheduledDate: date('scheduled_date').notNull(),
  scheduledTimeStart: varchar('scheduled_time_start', { length: 10 }).notNull(),
  scheduledTimeEnd: varchar('scheduled_time_end', { length: 10 }).notNull(),
  status: verificationStatusEnum('status').notNull().default('scheduled'),
  assignedEmployeeId: uuid('assigned_employee_id').references(() => users.id),
  queuePosition: integer('queue_position'),
  startedAt: timestamp('started_at', { withTimezone: true }),
  completedAt: timestamp('completed_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
