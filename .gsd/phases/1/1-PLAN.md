---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Monorepo Scaffolding & Tooling

## Objective
Set up the monorepo structure with shared TypeScript configuration, ESLint, Prettier, and package workspaces. This is the foundation every other plan depends on.

## Context
- .gsd/SPEC.md — Tech stack: Node.js + Express/Fastify + React + PostgreSQL
- .gsd/ROADMAP.md — Phase 1 deliverables

## Tasks

<task type="auto">
  <name>Initialize monorepo with npm workspaces</name>
  <files>
    package.json
    packages/backend/package.json
    packages/frontend/package.json
    packages/shared/package.json
    .gitignore
    .nvmrc
  </files>
  <action>
    1. Create root `package.json` with npm workspaces pointing to `packages/*`
    2. Create `packages/backend/package.json` with name `@daily-ico/backend`
       - Dependencies: express, cors, helmet, compression, morgan, dotenv, pg, drizzle-orm, argon2, jsonwebtoken, zod, uuid
       - Dev dependencies: typescript, @types/node, @types/express, @types/cors, @types/jsonwebtoken, @types/uuid, tsx, nodemon
    3. Create `packages/frontend/package.json` — placeholder (will be scaffolded with Vite+React in Phase 4)
       - Just name `@daily-ico/frontend` and version for now
    4. Create `packages/shared/package.json` with name `@daily-ico/shared`
       - This will hold shared types, constants, and validation schemas
    5. Create `.gitignore` with: node_modules, dist, .env, .env.*, *.log, coverage, .DS_Store, uploads/
    6. Create `.nvmrc` with `20` (Node.js LTS)
    - Do NOT install dependencies yet (that's for Docker/dev environment setup in Plan 1.5)
    - Do NOT use yarn or pnpm — stick to npm workspaces
  </action>
  <verify>
    Test-Path "package.json" -and Test-Path "packages/backend/package.json" -and Test-Path "packages/shared/package.json"
  </verify>
  <done>Root package.json has workspaces config. All 3 sub-packages exist with correct names.</done>
</task>

<task type="auto">
  <name>Configure TypeScript, ESLint, and Prettier</name>
  <files>
    tsconfig.json
    tsconfig.base.json
    packages/backend/tsconfig.json
    packages/shared/tsconfig.json
    .eslintrc.json
    .prettierrc
    .prettierignore
  </files>
  <action>
    1. Create `tsconfig.base.json` — shared compiler options:
       - target: ES2022, module: NodeNext, moduleResolution: NodeNext
       - strict: true, esModuleInterop: true, skipLibCheck: true
       - declaration: true, declarationMap: true, sourceMap: true
       - outDir, rootDir configured per package
       - paths for @daily-ico/shared
    2. Create root `tsconfig.json` — references to backend and shared
    3. Create `packages/backend/tsconfig.json` extending base, with:
       - rootDir: ./src, outDir: ./dist
       - references to ../shared
    4. Create `packages/shared/tsconfig.json` extending base, with:
       - rootDir: ./src, outDir: ./dist
       - composite: true (for project references)
    5. Create `.eslintrc.json`:
       - Extend: eslint:recommended, plugin:@typescript-eslint/recommended
       - Parser: @typescript-eslint/parser
       - Rules: no-unused-vars warn, no-console warn, consistent-return error
    6. Create `.prettierrc`:
       - singleQuote: true, semi: true, tabWidth: 2, trailingComma: "es5", printWidth: 100
    7. Create `.prettierignore`: node_modules, dist, coverage, .gsd
    - Do NOT create the frontend tsconfig yet (Vite will generate it)
  </action>
  <verify>
    Test-Path "tsconfig.base.json" -and Test-Path "packages/backend/tsconfig.json" -and Test-Path ".eslintrc.json" -and Test-Path ".prettierrc"
  </verify>
  <done>TypeScript project references work across packages. ESLint and Prettier configs exist.</done>
</task>

<task type="auto">
  <name>Create shared types package structure</name>
  <files>
    packages/shared/src/index.ts
    packages/shared/src/types/user.types.ts
    packages/shared/src/types/agent.types.ts
    packages/shared/src/types/message.types.ts
    packages/shared/src/types/admin.types.ts
    packages/shared/src/types/index.ts
    packages/shared/src/constants/roles.ts
    packages/shared/src/constants/status.ts
    packages/shared/src/constants/index.ts
  </files>
  <action>
    1. Create `packages/shared/src/types/user.types.ts`:
       - UserRole enum: VISITOR, AGENT, ADMIN, EMPLOYEE
       - BaseUser interface: id, email, role, createdAt, updatedAt
       - AgentStatus enum: PENDING_PRE_APPROVAL, PRE_APPROVED, PENDING_FINAL_APPROVAL, APPROVED, REJECTED, BANNED, PAUSED, EXITED
       - AgentType enum: INDIVIDUAL, COMPANY
    2. Create `packages/shared/src/types/agent.types.ts`:
       - IndividualAgent interface: firstName, lastName, dob, whatsapp, email, officeAddress, homeAddress, areaServiced, profilePhoto, etc.
       - CompanyAgent interface: companyName, directorsNames[], incorporationDate, contactNumber, email, website, logo, boardResolution, etc.
       - AgentProfile interface (union): type + fields + privacySettings + walletAddresses
       - PrivacySettings type: per-field show/hide booleans
    3. Create `packages/shared/src/types/message.types.ts`:
       - VisitorMessage interface: id, visitorIp, visitorCountry, whatsapp?, email, location, messageText, agentIds[], status, createdAt
       - MessageStatus enum: UNREAD, READ, CONTACTING, CONTACTED, COMPLETED
       - AgentNote interface: id, messageId, agentId, noteText, contactType, createdAt
    4. Create `packages/shared/src/types/admin.types.ts`:
       - EmployeePermissions interface: canVerifyDocuments, canApproveAgents, canAcceptVideoQueue, canCaptureVerificationImages
       - Employee interface: id, email, name, permissions, status (ACTIVE, PAUSED, HIBERNATED)
       - CoinNetwork interface: id, name, symbol, rpcUrl, contractAddress, pricingUsd, isActive
    5. Create barrel exports: types/index.ts re-exports all types, constants/index.ts re-exports all constants
    6. Create `packages/shared/src/constants/roles.ts` and `status.ts` with the enum values
    7. Create `packages/shared/src/index.ts` re-exporting everything
  </action>
  <verify>
    Test-Path "packages/shared/src/index.ts" -and Test-Path "packages/shared/src/types/agent.types.ts"
  </verify>
  <done>Shared types package has all core domain types and constants. Barrel exports work.</done>
</task>

## Success Criteria
- [ ] Monorepo root with npm workspaces configured
- [ ] 3 packages: backend, frontend (placeholder), shared
- [ ] TypeScript project references compile correctly
- [ ] ESLint and Prettier configs in place
- [ ] Shared types cover all domain entities (users, agents, messages, admin)
