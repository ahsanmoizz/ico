import { Router, type Request, type Response } from 'express';
import { authService } from '../services/auth.service.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { registerSchema, loginSchema, refreshTokenSchema } from '../validators/auth.validators.js';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const parsed = registerSchema.parse(req.body);
    const result = await authService.register(parsed);
    res.status(201).json({ success: true, data: result });
  } catch (error: unknown) {
    const err = error as Error & { statusCode?: number; issues?: unknown[] };
    if (err.name === 'ZodError') {
      res.status(400).json({
        success: false,
        error: { message: 'Validation failed', code: 'VALIDATION_ERROR', details: err.issues },
      });
      return;
    }
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: { message: err.message || 'Registration failed', code: 'REGISTRATION_ERROR' },
    });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const parsed = loginSchema.parse(req.body);
    const result = await authService.login(parsed.email, parsed.password, {
      userAgent: req.headers['user-agent'],
      ipAddress: req.ip,
    });
    res.json({ success: true, data: result });
  } catch (error: unknown) {
    const err = error as Error & { statusCode?: number; issues?: unknown[] };
    if (err.name === 'ZodError') {
      res.status(400).json({
        success: false,
        error: { message: 'Validation failed', code: 'VALIDATION_ERROR', details: err.issues },
      });
      return;
    }
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: { message: err.message || 'Login failed', code: 'AUTH_ERROR' },
    });
  }
});

// POST /api/auth/refresh
router.post('/refresh', async (req: Request, res: Response) => {
  try {
    const parsed = refreshTokenSchema.parse(req.body);
    const tokens = await authService.refreshTokens(parsed.refreshToken);
    res.json({ success: true, data: tokens });
  } catch (error: unknown) {
    const err = error as Error & { statusCode?: number; issues?: unknown[] };
    if (err.name === 'ZodError') {
      res.status(400).json({
        success: false,
        error: { message: 'Validation failed', code: 'VALIDATION_ERROR', details: err.issues },
      });
      return;
    }
    const statusCode = err.statusCode || 401;
    res.status(statusCode).json({
      success: false,
      error: { message: err.message || 'Token refresh failed', code: 'TOKEN_ERROR' },
    });
  }
});

// POST /api/auth/logout
router.post('/logout', authenticate, async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body as { refreshToken?: string };
    if (!refreshToken) {
      res.status(400).json({
        success: false,
        error: { message: 'Refresh token is required', code: 'VALIDATION_ERROR' },
      });
      return;
    }
    await authService.logout(req.user!.userId, refreshToken);
    res.json({ success: true, data: { message: 'Logged out successfully' } });
  } catch (error: unknown) {
    const err = error as Error;
    res.status(500).json({
      success: false,
      error: { message: err.message || 'Logout failed', code: 'LOGOUT_ERROR' },
    });
  }
});

export default router;
