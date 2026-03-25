import 'dotenv/config';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { db, closeDatabaseConnection } from './connection.js';

async function runMigrations() {
  console.log('[DB] Running migrations...');
  try {
    await migrate(db, { migrationsFolder: './drizzle' });
    console.log('[DB] Migrations completed successfully');
  } catch (error) {
    console.error('[DB] Migration failed:', error);
    process.exit(1);
  } finally {
    await closeDatabaseConnection();
  }
}

runMigrations();
