import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import compression from 'compression';
import { securityHeaders } from './middleware/security-headers.js';
import { requestLogger } from './middleware/request-logger.js';
import { globalLimiter } from './middleware/rate-limiter.js';
import { auditMiddleware } from './middleware/audit.middleware.js';
import { errorHandler } from './middleware/error-handler.js';
import routes from './routes/index.js';

const app = express();

// ─── Security ────────────────────────────────────────────────
app.use(securityHeaders);
app.set('trust proxy', 1);

// ─── CORS ────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env['CORS_ORIGIN'] || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ─── Body Parsing ────────────────────────────────────────────
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── Logging & Rate Limiting ─────────────────────────────────
app.use(requestLogger);
app.use(globalLimiter);
app.use(auditMiddleware);

// ─── Routes ──────────────────────────────────────────────────
app.use('/api', routes);

// ─── 404 Handler ─────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { message: 'Route not found', code: 'NOT_FOUND' },
  });
});

// ─── Error Handler (must be last) ────────────────────────────
app.use(errorHandler);

export default app;
