import type { Request, Response, NextFunction } from 'express';

export interface AuditContext {
  ipAddress: string;
  userAgent: string;
}

declare global {
  namespace Express {
    interface Request {
      auditContext?: AuditContext;
    }
  }
}

/**
 * Captures request metadata (IP, user-agent) for downstream audit calls.
 */
export function auditMiddleware(req: Request, _res: Response, next: NextFunction): void {
  req.auditContext = {
    ipAddress: req.ip || req.socket.remoteAddress || 'unknown',
    userAgent: req.headers['user-agent'] || 'unknown',
  };
  next();
}
