import type { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, verifyStage2Token, type TokenPayload } from '../utils/jwt.js';

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

/**
 * Authenticate middleware — requires valid Bearer token.
 * Sets req.user on success, returns 401 on failure.
 */
export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: { message: 'Authorization header missing or invalid', code: 'UNAUTHORIZED' },
    });
    return;
  }

  const token = authHeader.slice(7);
  try {
    req.user = verifyAccessToken(token);
    next();
  } catch {
    res.status(401).json({
      success: false,
      error: { message: 'Invalid or expired access token', code: 'TOKEN_EXPIRED' },
    });
  }
}

/**
 * Optional auth middleware — sets req.user if valid token present, continues either way.
 */
export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    try {
      req.user = verifyAccessToken(authHeader.slice(7));
    } catch {
      // Token invalid, but optional — continue without user
    }
  }
  next();
}

/**
 * Middleware for Stage 2 Registration. Requires the specific 72hr Stage 2 JWT.
 */
export function requireStage2Token(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      error: { message: 'Stage 2 token missing', code: 'UNAUTHORIZED' },
    });
    return;
  }

  const token = authHeader.slice(7);
  try {
    const payload = verifyStage2Token(token);
    // Attach stage2Payload to request
    (req as any).stage2Payload = payload;
    next();
  } catch {
    res.status(401).json({
      success: false,
      error: { message: 'Invalid or expired Stage 2 token', code: 'TOKEN_EXPIRED' },
    });
  }
}
