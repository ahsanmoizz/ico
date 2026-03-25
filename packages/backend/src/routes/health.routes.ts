import { Router, type Request, type Response } from 'express';
import { checkDatabaseConnection } from '../db/connection.js';

const router = Router();

// GET /api/health
router.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      nodeVersion: process.version,
      environment: process.env['NODE_ENV'] || 'development',
    },
  });
});

// GET /api/health/db
router.get('/db', async (_req: Request, res: Response) => {
  const result = await checkDatabaseConnection();
  const statusCode = result.ok ? 200 : 503;
  res.status(statusCode).json({
    success: result.ok,
    data: {
      status: result.ok ? 'ok' : 'error',
      latencyMs: result.latencyMs,
    },
  });
});

export default router;
