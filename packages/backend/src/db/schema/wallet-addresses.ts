import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';
import { agents } from './agents.js';
import { coinNetworks } from './coin-networks.js';

export const walletAddresses = pgTable('wallet_addresses', {
  id: uuid('id').primaryKey().defaultRandom(),
  agentId: uuid('agent_id')
    .notNull()
    .references(() => agents.id),
  coinNetworkId: uuid('coin_network_id')
    .notNull()
    .references(() => coinNetworks.id),
  walletAddress: varchar('wallet_address', { length: 100 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
