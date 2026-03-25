import app from './app.js';
import { pool, closeDatabaseConnection } from './db/connection.js';
import { getLogger } from './utils/logger.js';
import { startDocumentExpiryCron } from './cron/document-expiry.cron.js';

const log = getLogger('server');
const PORT = parseInt(process.env['PORT'] || '3001', 10);

async function start() {
  // Test database connection
  try {
    const client = await pool.connect();
    await client.query('SELECT 1');
    client.release();
    log.info('Database connected');
    
    // Start background jobs only if DB is available
    startDocumentExpiryCron();
  } catch (error) {
    log.error('Failed to connect to database', {
      error: (error as Error).message,
    });
    log.warn('Server starting without database — some routes will fail');
  }

  const server = app.listen(PORT, () => {
    log.info(`Server started`, {
      port: PORT,
      environment: process.env['NODE_ENV'] || 'development',
      nodeVersion: process.version,
    });
  });

  // ─── Graceful Shutdown ──────────────────────────────────────
  const shutdown = async (signal: string) => {
    log.info(`${signal} received — shutting down gracefully`);

    server.close(async () => {
      log.info('HTTP server closed');
      await closeDatabaseConnection();
      log.info('Shutdown complete');
      process.exit(0);
    });

    // Force shutdown after 10 seconds
    setTimeout(() => {
      log.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  process.on('unhandledRejection', (reason) => {
    log.error('Unhandled rejection', { reason: String(reason) });
  });

  process.on('uncaughtException', (error) => {
    log.error('Uncaught exception', { error: error.message, stack: error.stack });
    process.exit(1);
  });
}

start();
