import { pgTable, uuid, varchar, text, boolean, timestamp, date, jsonb } from 'drizzle-orm/pg-core';
import { agents } from './agents.js';

export const companies = pgTable('companies', {
  id: uuid('id').primaryKey().defaultRandom(),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),

  companyName: varchar('company_name', { length: 255 }).notNull(),
  directorsNames: jsonb('directors_names').$type<string[]>().notNull().default([]),
  incorporationDate: date('incorporation_date'),
  contactNumber: varchar('contact_number', { length: 20 }),
  email: varchar('email', { length: 255 }).notNull(),
  websiteAddress: varchar('website_address', { length: 500 }),
  logoUrl: varchar('logo_url', { length: 500 }),
  boardResolutionUrl: varchar('board_resolution_url', { length: 500 }),
  registrationNumber: varchar('registration_number', { length: 100 }),
  officeAddress: text('office_address'),
  branchAddress: text('branch_address'),
  managersName: varchar('managers_name', { length: 200 }),
  managersWhatsapp: varchar('managers_whatsapp', { length: 20 }),
  managersEmail: varchar('managers_email', { length: 255 }),
  contactPerson: varchar('contact_person', { length: 200 }),
  contactPersonPhone: varchar('contact_person_phone', { length: 20 }),

  // Company-specific privacy
  showCompanyName: boolean('show_company_name').notNull().default(true),
  showDirectorsNames: boolean('show_directors_names').notNull().default(false),
  showContactNumber: boolean('show_contact_number').notNull().default(true),
  showWebsite: boolean('show_website').notNull().default(true),
  showLogo: boolean('show_logo').notNull().default(true),
  showContactPerson: boolean('show_contact_person').notNull().default(true),
  showContactPersonPhone: boolean('show_contact_person_phone').notNull().default(true),

  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
