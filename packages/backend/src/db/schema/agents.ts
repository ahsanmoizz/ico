import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  timestamp,
  doublePrecision,
  date,
  pgEnum,
  integer,
} from 'drizzle-orm/pg-core';
import { users } from './users.js';

export const agentTypeEnum = pgEnum('agent_type', ['individual', 'company']);

export const agentStatusEnum = pgEnum('agent_status', [
  'pending_pre_approval',
  'pre_approved',
  'pending_final_approval',
  'approved',
  'rejected',
  'banned',
  'paused',
  'exited',
]);

export const agents = pgTable('agents', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id),
  agentType: agentTypeEnum('agent_type').notNull(),
  status: agentStatusEnum('status').notNull().default('pending_pre_approval'),

  // Individual fields
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  dob: date('dob'),
  whatsapp: varchar('whatsapp', { length: 20 }),

  // Common fields
  officeAddress: text('office_address'),
  homeAddress: text('home_address'),
  areaServiced: text('area_serviced'),
  profilePhotoUrl: varchar('profile_photo_url', { length: 500 }),

  // Location
  latitude: doublePrecision('latitude'),
  longitude: doublePrecision('longitude'),
  country: varchar('country', { length: 100 }).notNull(),
  state: varchar('state', { length: 100 }).notNull(),
  city: varchar('city', { length: 100 }).notNull(),
  area: varchar('area', { length: 200 }),

  // Pre-approval
  preApprovalDescription: text('pre_approval_description'),

  // Online status
  isOnline: boolean('is_online').notNull().default(false),
  onlineStatusDays: integer('online_status_days').default(7),

  // Privacy settings
  showFirstName: boolean('show_first_name').notNull().default(true),
  showLastName: boolean('show_last_name').notNull().default(true),
  showWhatsapp: boolean('show_whatsapp').notNull().default(true),
  showEmail: boolean('show_email').notNull().default(true),
  showOfficeAddress: boolean('show_office_address').notNull().default(true),
  showHomeAddress: boolean('show_home_address').notNull().default(false),
  showAreaServiced: boolean('show_area_serviced').notNull().default(true),
  showProfilePhoto: boolean('show_profile_photo').notNull().default(true),

  // Approval tracking
  preApprovedAt: timestamp('pre_approved_at', { withTimezone: true }),
  preApprovedBy: uuid('pre_approved_by').references(() => users.id),
  finalApprovedAt: timestamp('final_approved_at', { withTimezone: true }),
  finalApprovedBy: uuid('final_approved_by').references(() => users.id),

  // Timestamps
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});
