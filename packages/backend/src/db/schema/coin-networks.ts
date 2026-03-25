import { pgTable, uuid, varchar, decimal, boolean, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users.js';

export const coinNetworks = pgTable('coin_networks', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),
  symbol: varchar('symbol', { length: 20 }).notNull(),
  rpcUrl: varchar('rpc_url', { length: 500 }).notNull(),
  contractAddress: varchar('contract_address', { length: 100 }),
  pricingValue: decimal('pricing_value', { precision: 18, scale: 8 }).notNull().default('0'),
  pricingCurrency: varchar('pricing_currency', { length: 10 }).notNull().default('USD'),
  isActive: boolean('is_active').notNull().default(true),
  createdBy: uuid('created_by')
    .notNull()
    .references(() => users.id),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
