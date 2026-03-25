---
phase: 1
plan: 4
wave: 2
---

# Plan 1.4: API Scaffolding & Middleware Stack

## Objective
Create the Express application entry point with the full middleware stack: security headers, CORS, rate limiting, request validation, error handling, structured logging, and health check endpoint.

## Context
- .gsd/SPEC.md — Security requirements (CSP, rate limiting, input validation)
- packages/backend/src/middleware/ — Auth/RBAC middleware (from Plan 1.3)
- packages/backend/src/db/connection.ts — Database connection (from Plan 1.2)

## Tasks

<task type="auto">
  <name>Create Express app with middleware stack</name>
  <files>
    packages/backend/src/app.ts
    packages/backend/src/server.ts
    packages/backend/src/middleware/error-handler.ts
    packages/backend/src/middleware/rate-limiter.ts
    packages/backend/src/middleware/request-logger.ts
    packages/backend/src/middleware/validate.ts
    packages/backend/src/middleware/security-headers.ts
    packages/backend/src/utils/api-response.ts
    packages/backend/src/utils/api-error.ts
    packages/backend/src/utils/logger.ts
    packages/backend/src/routes/index.ts
    packages/backend/src/routes/health.routes.ts
  </files>
  <action>
    1. Create `packages/backend/src/utils/logger.ts`:
       - Simple structured logger using console with JSON output in production
       - Levels: info, warn, error, debug
       - Include timestamp, level, message, and optional metadata
       - In development: pretty-print. In production: JSON.
    2. Create `packages/backend/src/utils/api-response.ts`:
       - success(data, meta?): { success: true, data, meta }
       - error(message, code?, details?): { success: false, error: { message, code, details } }
       - paginated(data, page, limit, total): { success: true, data, meta: { page, limit, total, totalPages } }
    3. Create `packages/backend/src/utils/api-error.ts`:
       - AppError class extending Error: statusCode, code, isOperational
       - Factory methods: badRequest(msg), unauthorized(msg), forbidden(msg), notFound(msg), conflict(msg), internal(msg)
    4. Create `packages/backend/src/middleware/security-headers.ts`:
       - Use helmet with strict CSP:
         defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"], imgSrc: ["'self'", "data:", "https://*.tile.openstreetmap.org"], connectSrc: ["'self'"]
       - X-Content-Type-Options: nosniff
       - X-Frame-Options: DENY
       - Referrer-Policy: strict-origin-when-cross-origin
    5. Create `packages/backend/src/middleware/rate-limiter.ts`:
       - Global rate limit: 100 requests per 15 minutes per IP
       - Auth rate limit: 5 requests per 15 minutes per IP (for login/register)
       - Use express-rate-limit with in-memory store (Redis store will be added in deployment phase)
       - Export: globalLimiter, authLimiter, strictLimiter (3 req/15min for password reset etc.)
    6. Create `packages/backend/src/middleware/request-logger.ts`:
       - Log: method, url, status, response time, IP, user-agent
       - Skip health check endpoint from logging
       - Use the structured logger from utils
    7. Create `packages/backend/src/middleware/validate.ts`:
       - validateBody(schema: ZodSchema): middleware that validates req.body
       - validateQuery(schema: ZodSchema): middleware that validates req.query
       - validateParams(schema: ZodSchema): middleware that validates req.params
       - On validation error: return 400 with Zod error details
    8. Create `packages/backend/src/middleware/error-handler.ts`:
       - Global error handler (4 args: err, req, res, next)
       - If AppError: return statusCode and message
       - If Zod error: return 400 with formatted validation errors
       - If unknown: log full error, return 500 generic message
       - Never leak stack traces in production
    9. Create `packages/backend/src/routes/health.routes.ts`:
       - GET /api/health — returns { status: 'ok', timestamp, uptime }
       - GET /api/health/db — checks database connection, returns { status: 'ok'|'error', latency }
    10. Create `packages/backend/src/routes/index.ts`:
        - Import and mount all route modules: /api/auth, /api/health
        - Export router
    11. Create `packages/backend/src/app.ts`:
        - Create Express app
        - Apply middleware in order: security-headers, cors, compression, express.json (limit: '10mb'), express.urlencoded, request-logger, global rate limiter
        - Mount routes
        - Apply error handler as last middleware
    12. Create `packages/backend/src/server.ts`:
        - Import app
        - Connect to database
        - Start HTTP server on PORT from env
        - Graceful shutdown handler: close server, close DB pool, exit
        - Log startup info: port, environment, node version
    - CORS origin must come from CORS_ORIGIN env variable
    - JSON body limit: 10mb (for document uploads will use multipart, but base64 might still be large)
  </action>
  <verify>
    Test-Path "packages/backend/src/app.ts" -and Test-Path "packages/backend/src/server.ts" -and Test-Path "packages/backend/src/middleware/error-handler.ts" -and Test-Path "packages/backend/src/middleware/rate-limiter.ts"
  </verify>
  <done>Express app boots with full middleware stack. Health check endpoint responds. Error handler catches all errors. Rate limiters configured for global and auth routes.</done>
</task>

<task type="auto">
  <name>Add npm scripts and audit log utility</name>
  <files>
    packages/backend/src/utils/audit.ts
    packages/backend/src/middleware/audit.middleware.ts
  </files>
  <action>
    1. Create `packages/backend/src/utils/audit.ts`:
       - logAudit(params: { userId?, action, entityType, entityId, oldValue?, newValue?, ipAddress?, userAgent? }): inserts into audit_logs table
       - This is the ONLY way to write to audit_logs
       - Async, non-blocking (fire and forget, but log errors)
    2. Create `packages/backend/src/middleware/audit.middleware.ts`:
       - Express middleware that captures req metadata (IP, user-agent) for downstream audit calls
       - Attaches auditContext to req for easy access in route handlers
    3. Update `packages/backend/package.json` scripts:
       - "dev": "nodemon --exec tsx src/server.ts"
       - "build": "tsc -b"
       - "start": "node dist/server.js"
       - "db:generate": "drizzle-kit generate"
       - "db:migrate": "tsx src/db/migrate.ts"
       - "db:studio": "drizzle-kit studio"
    - Audit logging must NEVER block the request/response cycle
    - All audit entries are immutable (append-only)
  </action>
  <verify>
    Test-Path "packages/backend/src/utils/audit.ts" -and Test-Path "packages/backend/src/middleware/audit.middleware.ts"
  </verify>
  <done>Audit utility writes to audit_logs table. Middleware captures request metadata. Package.json has dev/build/start/db scripts.</done>
</task>

## Success Criteria
- [ ] Express app starts and responds to GET /api/health
- [ ] Security headers (helmet + CSP) applied
- [ ] CORS configured from environment variable
- [ ] Rate limiters: global (100/15min), auth (5/15min), strict (3/15min)
- [ ] Validation middleware works with Zod schemas
- [ ] Error handler returns consistent format, never leaks internals in production
- [ ] Audit log utility writes immutable records
- [ ] Graceful shutdown closes DB connections
