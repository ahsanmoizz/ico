---
phase: 1
plan: 2
wave: 1
---

# Plan 1.2: PostgreSQL Schema Design

## Objective
Design and create the complete database schema using Drizzle ORM with PostgreSQL. Covers all tables needed for the full application: users, agents, companies, documents, messages, notes, pages, settings, coin networks, audit logs, and sessions.

## Context
- .gsd/SPEC.md — All entity relationships and data requirements
- .gsd/ROADMAP.md — Phase 1 deliverables
- packages/shared/src/types/ — Domain types (created in Plan 1.1, but schema is independent)

## Tasks

<task type="auto">
  <name>Create Drizzle schema files</name>
  <files>
    packages/backend/src/db/schema/users.ts
    packages/backend/src/db/schema/agents.ts
    packages/backend/src/db/schema/companies.ts
    packages/backend/src/db/schema/documents.ts
    packages/backend/src/db/schema/messages.ts
    packages/backend/src/db/schema/notes.ts
    packages/backend/src/db/schema/pages.ts
    packages/backend/src/db/schema/employees.ts
    packages/backend/src/db/schema/coin-networks.ts
    packages/backend/src/db/schema/wallet-addresses.ts
    packages/backend/src/db/schema/audit-logs.ts
    packages/backend/src/db/schema/sessions.ts
    packages/backend/src/db/schema/settings.ts
    packages/backend/src/db/schema/verification-schedules.ts
    packages/backend/src/db/schema/agent-images.ts
    packages/backend/src/db/schema/index.ts
  </files>
  <action>
    1. **users table**: id (uuid PK), email (unique), passwordHash, role (enum: visitor/agent/admin/employee), isActive, isEmailVerified, lastSeenAt, createdAt, updatedAt, deletedAt (soft delete)
    2. **agents table**: id (uuid PK), userId (FK users), agentType (enum: individual/company), status (enum: pending_pre_approval/pre_approved/pending_final/approved/rejected/banned/paused/exited), firstName, lastName, dob, whatsapp, officeAddress, homeAddress, areaServiced, profilePhotoUrl, latitude, longitude, country, state, city, area, preApprovalDescription, isOnline, onlineStatusDays (admin configured), preApprovedAt, preApprovedBy, finalApprovedAt, finalApprovedBy, createdAt, updatedAt, deletedAt
       - Privacy columns: showFirstName, showLastName, showWhatsapp, showEmail, showOfficeAddress, showHomeAddress, showAreaServiced, showProfilePhoto (all boolean, default true)
    3. **companies table**: id (uuid PK), agentId (FK agents), companyName, directorsNames (jsonb), incorporationDate, contactNumber, email, websiteAddress, logo, boardResolutionUrl, branchAddress, managersName, managersWhatsapp, managersEmail, contactPerson, contactPersonPhone, registrationNumber, officeAddress, createdAt, updatedAt
       - Privacy columns matching company-specific fields
    4. **documents table**: id (uuid PK), agentId (FK agents), documentType (enum: id/certification/address_proof/board_resolution/selfie), fileUrl, fileName, mimeType, status (enum: pending/approved/rejected), expiryDate, expiryReminderSent, reviewedBy (FK users), reviewedAt, reviewNote, uploadedAt, createdAt, deletedAt
    5. **agent_images table**: id (uuid PK), agentId (FK agents), imageUrl, imageType (profile/additional), status (enum: pending/approved/rejected), approvedBy (FK users), approvedAt, isVisibleOnMap, isVisibleOnList, createdAt, deletedAt
    6. **messages table**: id (uuid PK), visitorIp, visitorCountry, visitorWhatsapp, visitorEmail, visitorLocation, messageText, status (enum: unread/read/contacting/contacted/completed), createdAt
    7. **message_recipients table**: id (uuid PK), messageId (FK messages), agentId (FK agents), readAt, status (enum per agent), transferredBy (FK users), transferredAt
    8. **notes table**: id (uuid PK), messageRecipientId (FK message_recipients), agentId (FK agents), noteText, contactType (enum: spoken/email/whatsapp/other), createdAt, updatedAt
    9. **pages table**: id (uuid PK), title, slug (unique), content (text — rich HTML), isPublished, sortOrder, createdBy (FK users), createdAt, updatedAt, deletedAt
    10. **employees table**: id (uuid PK), userId (FK users), invitedByAdminId (FK users), canVerifyDocuments, canApproveAgents, canAcceptVideoQueue, canCaptureVerificationImages, status (enum: active/paused/hibernated), invitedAt, createdAt, updatedAt
    11. **coin_networks table**: id (uuid PK), name, symbol, rpcUrl, contractAddress, pricingValue (decimal), pricingCurrency, isActive, createdBy (FK users), createdAt, updatedAt
    12. **wallet_addresses table**: id (uuid PK), agentId (FK agents), coinNetworkId (FK coin_networks), walletAddress, createdAt, updatedAt
    13. **audit_logs table**: id (uuid PK), userId (FK users nullable), action (text), entityType (text), entityId (uuid), oldValue (jsonb), newValue (jsonb), ipAddress, userAgent, createdAt
       - This table is APPEND-ONLY, no update/delete operations
    14. **sessions table**: id (uuid PK), userId (FK users), refreshToken (text), userAgent, ipAddress, expiresAt, createdAt
    15. **verification_schedules table**: id (uuid PK), agentId (FK agents), scheduledDate, scheduledTimeStart, scheduledTimeEnd, status (enum: scheduled/waiting/in_progress/completed/cancelled/rescheduled), assignedEmployeeId (FK users), queuePosition, startedAt, completedAt, createdAt, updatedAt
    16. **settings table**: id (uuid PK), key (unique text), value (jsonb), description, updatedBy (FK users), updatedAt
    17. Create barrel export `index.ts` re-exporting all schemas
    - Use drizzle-orm/pg-core for all table definitions
    - All tables use uuid primary keys (crypto.randomUUID)
    - All timestamps use `timestamp('created_at').defaultNow().notNull()`
    - All soft-delete tables have `deletedAt` column (nullable timestamp)
    - NO data is ever physically deleted per SPEC constraint
  </action>
  <verify>
    Get-ChildItem "packages/backend/src/db/schema/*.ts" | Measure-Object | Select-Object -ExpandProperty Count
    # Should be >= 16 files
  </verify>
  <done>All 16+ schema files exist with complete column definitions. Barrel export works.</done>
</task>

<task type="auto">
  <name>Create database connection and migration config</name>
  <files>
    packages/backend/src/db/connection.ts
    packages/backend/src/db/migrate.ts
    packages/backend/drizzle.config.ts
    packages/backend/.env.example
  </files>
  <action>
    1. Create `packages/backend/src/db/connection.ts`:
       - Import drizzle from drizzle-orm/node-postgres
       - Import Pool from pg
       - Read DATABASE_URL from env
       - Export `db` instance and `pool` for graceful shutdown
       - Handle connection errors with logging
    2. Create `packages/backend/drizzle.config.ts`:
       - Configure drizzle-kit for PostgreSQL
       - Schema path: ./src/db/schema/*
       - Out: ./drizzle (migration files)
       - Driver: pg
       - dbCredentials from DATABASE_URL env
    3. Create `packages/backend/src/db/migrate.ts`:
       - Script to run pending migrations using drizzle-kit migrate
       - Log success/failure
    4. Create `packages/backend/.env.example`:
       - DATABASE_URL=postgresql://user:password@localhost:5432/daily_ico
       - JWT_SECRET=your-jwt-secret-here
       - JWT_REFRESH_SECRET=your-refresh-secret-here
       - OTP_API_KEY=your-2factor-api-key
       - OTP_PROVIDER=2factor
       - NODE_ENV=development
       - PORT=3001
       - CORS_ORIGIN=http://localhost:5173
       - DAILY_RPC_URL=https://rpc.daily.network
    - Use connection pooling (min: 2, max: 10)
    - Include SSL config toggle for production
  </action>
  <verify>
    Test-Path "packages/backend/src/db/connection.ts" -and Test-Path "packages/backend/drizzle.config.ts" -and Test-Path "packages/backend/.env.example"
  </verify>
  <done>Database connection module reads from env. Drizzle config points to all schema files. .env.example documents all required env vars.</done>
</task>

## Success Criteria
- [ ] 16+ schema files covering all entities from SPEC
- [ ] All tables use UUID primary keys and timestamps
- [ ] Soft-delete pattern on all applicable tables (deletedAt column)
- [ ] Audit log table is append-only design
- [ ] Database connection module with pooling
- [ ] Drizzle config ready for migration generation
- [ ] .env.example documents all required environment variables
