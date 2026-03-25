import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/api-error.js';
import { getLogger } from '../utils/logger.js';

const log = getLogger('error-handler');

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  // Zod validation errors
  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: err.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      },
    });
    return;
  }

  // Known operational errors
  if (err instanceof AppError) {
    if (!err.isOperational) {
      log.error('Non-operational error', { message: err.message, stack: err.stack });
    }
    res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        code: err.code,
      },
    });
    return;
  }

  // Known errors with statusCode attached (from services)
  const statusCode = (err as Error & { statusCode?: number }).statusCode;
  if (statusCode) {
    res.status(statusCode).json({
      success: false,
      error: {
        message: err.message,
        code: 'ERROR',
      },
    });
    return;
  }

  // Unknown / unexpected errors — never leak internals in production
  log.error('Unhandled error', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  const isProd = process.env['NODE_ENV'] === 'production';
  res.status(500).json({
    success: false,
    error: {
      message: isProd ? 'An unexpected error occurred' : err.message,
      code: 'INTERNAL_ERROR',
    },
  });
}
