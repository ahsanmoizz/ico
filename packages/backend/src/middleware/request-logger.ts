import type { Request, Response, NextFunction } from 'express';
import { getLogger } from '../utils/logger.js';

const log = getLogger('http');

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  // Skip health check endpoints from logging
  if (req.path.startsWith('/api/health')) {
    next();
    return;
  }

  const start = Date.now();
  const originalEnd = res.end;

  // Override res.end to capture timing
  res.end = function (...args: Parameters<typeof originalEnd>) {
    const duration = Date.now() - start;
    log.info(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`, {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    });
    return originalEnd.apply(res, args);
  } as typeof originalEnd;

  next();
}
