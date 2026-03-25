---
phase: 1
plan: 5
wave: 2
---

# Plan 1.5: Docker Compose & Development Environment

## Objective
Create Docker Compose configuration for local development with Node.js, PostgreSQL, and Redis. Install all dependencies, generate initial database migration, and verify the full stack starts correctly.

## Context
- .gsd/SPEC.md — PostgreSQL, Redis mentioned
- packages/backend/package.json — Dependencies list (from Plan 1.1)
- packages/backend/drizzle.config.ts — DB config (from Plan 1.2)
- packages/backend/src/server.ts — App entry point (from Plan 1.4)

## Tasks

<task type="auto">
  <name>Create Docker Compose and Dockerfiles</name>
  <files>
    docker-compose.yml
    docker-compose.dev.yml
    packages/backend/Dockerfile
    packages/backend/Dockerfile.dev
    packages/backend/.dockerignore
    packages/backend/.env
  </files>
  <action>
    1. Create `docker-compose.yml` (base services):
       - **postgres** service:
         - Image: postgres:16-alpine
         - Port: 5432:5432
         - Environment: POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB (from .env)
         - Volume: postgres_data:/var/lib/postgresql/data
         - Healthcheck: pg_isready
       - **redis** service:
         - Image: redis:7-alpine
         - Port: 6379:6379
         - Volume: redis_data:/var/lib/redis/data
         - Healthcheck: redis-cli ping
       - Named volumes: postgres_data, redis_data
    2. Create `docker-compose.dev.yml` (development overrides):
       - **backend** service:
         - Build: context: ./packages/backend, dockerfile: Dockerfile.dev
         - Port: 3001:3001
         - Volumes: ./packages/backend/src:/app/src (live reload)
         - Depends on: postgres, redis
         - Environment from .env
         - Command: npm run dev
    3. Create `packages/backend/Dockerfile.dev`:
       - FROM node:20-alpine
       - WORKDIR /app
       - COPY package*.json ./
       - RUN npm install
       - COPY . .
       - EXPOSE 3001
       - CMD ["npm", "run", "dev"]
    4. Create `packages/backend/Dockerfile` (production):
       - Multi-stage build
       - Stage 1 (build): install deps, compile TypeScript
       - Stage 2 (runtime): node:20-alpine, copy dist, install prod deps only
       - EXPOSE 3001
       - CMD ["node", "dist/server.js"]
    5. Create `packages/backend/.dockerignore`:
       - node_modules, dist, .env, *.log, .git
    6. Create `packages/backend/.env` (copy from .env.example with local dev values):
       - DATABASE_URL=postgresql://dailyico:dailyico_dev@localhost:5432/daily_ico
       - JWT_SECRET=dev-jwt-secret-change-in-production
       - JWT_REFRESH_SECRET=dev-refresh-secret-change-in-production
       - NODE_ENV=development
       - PORT=3001
       - CORS_ORIGIN=http://localhost:5173
    - Docker Compose dev uses host networking for simplicity in development
    - Production Dockerfile uses multi-stage for minimal image size
    - Add .env to .gitignore (it should already be there from Plan 1.1)
  </action>
  <verify>
    Test-Path "docker-compose.yml" -and Test-Path "docker-compose.dev.yml" -and Test-Path "packages/backend/Dockerfile"
  </verify>
  <done>Docker Compose files exist for dev (with hot reload) and production. PostgreSQL, Redis, and backend services configured.</done>
</task>

<task type="auto">
  <name>Install dependencies and verify stack boots</name>
  <files>
    package-lock.json
  </files>
  <action>
    1. From project root, run `npm install` to install all workspace dependencies
    2. Verify TypeScript compilation: `cd packages/shared && npx tsc --noEmit`
    3. Verify backend TypeScript: `cd packages/backend && npx tsc --noEmit`
    4. Start PostgreSQL via Docker: `docker compose up -d postgres redis`
    5. Generate initial Drizzle migration: `cd packages/backend && npm run db:generate`
    6. Run migration: `cd packages/backend && npm run db:migrate`
    7. Start backend: `cd packages/backend && npm run dev`
    8. Test health endpoint: `curl http://localhost:3001/api/health`
    9. Test DB health: `curl http://localhost:3001/api/health/db`
    - If npm install fails on argon2 (native dependency), ensure build tools are available
    - If Docker is not available on the machine, document manual PostgreSQL setup steps
    - If any TypeScript errors exist, fix them before proceeding
  </action>
  <verify>
    # After starting services:
    Invoke-RestMethod -Uri "http://localhost:3001/api/health" -Method GET
    # Should return { success: true, data: { status: "ok", ... } }
  </verify>
  <done>npm install succeeds. TypeScript compiles without errors. Docker Compose starts postgres + redis. Backend serves /api/health with 200 OK. Database connection verified via /api/health/db.</done>
</task>

## Success Criteria
- [ ] `npm install` succeeds at root level with all workspaces
- [ ] TypeScript compiles without errors for shared and backend
- [ ] Docker Compose starts PostgreSQL 16 and Redis 7
- [ ] Initial Drizzle migration generates and applies successfully
- [ ] Backend starts and serves GET /api/health → 200 OK
- [ ] Database health check passes (GET /api/health/db)
- [ ] Development hot-reload works (change file → server restarts)
