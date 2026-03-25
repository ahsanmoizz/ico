---
phase: 1
plan: 3
wave: 2
---

# Plan 1.3: Authentication System (JWT + Argon2 + RBAC)

## Objective
Implement the complete authentication layer: registration, login, JWT access/refresh token management, password hashing with Argon2, and role-based access control middleware. This is the security gate for all protected routes.

## Context
- .gsd/SPEC.md — Security requirements (OWASP, RBAC/ABAC, Argon2)
- packages/backend/src/db/schema/users.ts — User table schema (from Plan 1.2)
- packages/backend/src/db/schema/sessions.ts — Session table for refresh tokens
- packages/shared/src/types/user.types.ts — UserRole enum
- packages/shared/src/constants/roles.ts — Role constants

## Tasks

<task type="auto">
  <name>Create authentication service and JWT utilities</name>
  <files>
    packages/backend/src/services/auth.service.ts
    packages/backend/src/utils/jwt.ts
    packages/backend/src/utils/password.ts
    packages/backend/src/types/express.d.ts
  </files>
  <action>
    1. Create `packages/backend/src/utils/password.ts`:
       - hashPassword(plain: string): Promise<string> — uses argon2.hash with recommended settings (type: argon2id, memoryCost: 65536, timeCost: 3, parallelism: 4)
       - verifyPassword(hash: string, plain: string): Promise<boolean> — uses argon2.verify
    2. Create `packages/backend/src/utils/jwt.ts`:
       - generateAccessToken(payload: TokenPayload): string — signs with JWT_SECRET, expiresIn: '15m'
       - generateRefreshToken(payload: TokenPayload): string — signs with JWT_REFRESH_SECRET, expiresIn: '7d'
       - verifyAccessToken(token: string): TokenPayload — verifies and returns payload
       - verifyRefreshToken(token: string): TokenPayload — verifies and returns payload
       - TokenPayload type: { userId: string, email: string, role: UserRole }
    3. Create `packages/backend/src/services/auth.service.ts`:
       - register(data: RegisterInput): creates user with hashed password, returns tokens
       - login(email: string, password: string): validates credentials, creates session, returns access + refresh tokens
       - refreshToken(refreshToken: string): validates refresh token, rotates tokens, updates session
       - logout(userId: string, refreshToken: string): removes session from DB
       - All methods include audit logging
    4. Create `packages/backend/src/types/express.d.ts`:
       - Extend Express Request interface to include `user?: TokenPayload`
    - JWT secrets MUST come from environment variables, never hardcoded
    - Refresh tokens stored hashed in sessions table (not plain text)
    - Include rate limit awareness (auth endpoints will be rate-limited in Plan 1.4)
  </action>
  <verify>
    Test-Path "packages/backend/src/services/auth.service.ts" -and Test-Path "packages/backend/src/utils/jwt.ts" -and Test-Path "packages/backend/src/utils/password.ts"
  </verify>
  <done>Auth service handles register, login, refresh, logout. Passwords hashed with Argon2id. JWTs use separate secrets for access/refresh.</done>
</task>

<task type="auto">
  <name>Create RBAC middleware and auth routes</name>
  <files>
    packages/backend/src/middleware/auth.middleware.ts
    packages/backend/src/middleware/rbac.middleware.ts
    packages/backend/src/routes/auth.routes.ts
    packages/backend/src/validators/auth.validators.ts
  </files>
  <action>
    1. Create `packages/backend/src/middleware/auth.middleware.ts`:
       - authenticate: Express middleware that extracts Bearer token from Authorization header, verifies JWT, attaches user to req.user
       - optionalAuth: Same but doesn't reject — sets req.user if token present, continues if not
       - Proper error responses: 401 Unauthorized with clear messages
    2. Create `packages/backend/src/middleware/rbac.middleware.ts`:
       - requireRole(...roles: UserRole[]): middleware factory that checks req.user.role against allowed roles
       - requirePermission(permission: keyof EmployeePermissions): middleware for employee-level permissions — queries employee record from DB
       - Returns 403 Forbidden with role mismatch message
    3. Create `packages/backend/src/validators/auth.validators.ts`:
       - Using Zod schemas:
       - registerSchema: email (valid email), password (min 8, uppercase, lowercase, number, special char), role (optional, defaults to AGENT)
       - loginSchema: email, password
       - refreshTokenSchema: refreshToken (required string)
    4. Create `packages/backend/src/routes/auth.routes.ts`:
       - POST /api/auth/register — validate with registerSchema, call auth.service.register
       - POST /api/auth/login — validate with loginSchema, call auth.service.login
       - POST /api/auth/refresh — validate with refreshTokenSchema, call auth.service.refreshToken
       - POST /api/auth/logout — authenticate middleware + call auth.service.logout
       - All routes return consistent JSON: { success: boolean, data?: any, error?: string }
    - CSRF protection will be added in Security phase, not here
    - Rate limiting config will be applied in Plan 1.4
  </action>
  <verify>
    Test-Path "packages/backend/src/middleware/auth.middleware.ts" -and Test-Path "packages/backend/src/middleware/rbac.middleware.ts" -and Test-Path "packages/backend/src/routes/auth.routes.ts"
  </verify>
  <done>Auth middleware extracts and verifies JWT. RBAC middleware enforces role checks. Auth routes handle full authentication lifecycle. Zod validators enforce input rules.</done>
</task>

## Success Criteria
- [ ] Password hashing uses Argon2id with recommended parameters
- [ ] JWT access tokens expire in 15 minutes, refresh tokens in 7 days
- [ ] Refresh tokens are stored hashed in the database
- [ ] Auth middleware extracts Bearer token and populates req.user
- [ ] RBAC middleware supports role-based AND permission-based checks
- [ ] All auth inputs validated with Zod schemas
- [ ] Auth routes return consistent JSON response format
