import rateLimit from 'express-rate-limit';

/** Global rate limiter: 100 requests per 15 minutes per IP */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { message: 'Too many requests, please try again later', code: 'RATE_LIMITED' },
  },
});

/** Auth rate limiter: 5 requests per 15 minutes per IP (login/register) */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { message: 'Too many auth attempts, please try again later', code: 'AUTH_RATE_LIMITED' },
  },
});

/** Strict rate limiter: 3 requests per 15 minutes (password reset, etc.) */
export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { message: 'Rate limit exceeded', code: 'RATE_LIMITED' },
  },
});
