---
phase: 2
plan: 2
wave: 2
---

# Plan 2.2: Stage 2 Registration & Document Uploads

## Objective
Implement the heavy onboarding stage. After pre-approval, the agent supplies full address information, GPS coordinates, and multiple verification documents.

## Context
- .gsd/SPEC.md
- packages/backend/src/db/schema/documents.ts
- packages/backend/src/utils/upload.ts

## Tasks

<task type="auto">
  <name>Stage 2 JWT Middleware</name>
  <files>packages/backend/src/middleware/auth.middleware.ts</files>
  <action>
    - Create a specific middleware `requireStage2Token` that verifies the 72hr Stage 2 JWT.
    - This token is structurally different from standard login tokens (it represents an agent mid-registration, not fully logged in).
  </action>
  <verify>Middleware reliably authenticates the token.</verify>
  <done>Middleware rejects standard Access tokens but accepts Stage 2 tokens.</done>
</task>

<task type="auto">
  <name>Stage 2 Route & Document Storage</name>
  <files>packages/backend/src/services/document.service.ts, packages/backend/src/routes/agent.routes.ts</files>
  <action>
    - Expand `utils/upload.ts` to support `multer.fields()` for multiple documents (ID, Cert, Address Proof, Board Res). Restrict to PDFs and JPEGs up to 10MB.
    - Implement `DocumentService.uploadDocument` to create records in the `documents` DB table, including tracking `expiryDate`.
    - Create `POST /api/agents/register/stage2`. Secured by `requireStage2Token`.
    - Update the agent row with latitude, longitude, and full address fields.
    - Update agent status to `pending_final_approval`.
  </action>
  <verify>Check the routes and service correctly insert into `documents` table.</verify>
  <done>Multiple documents can be parsed and saved to the DB simultaneously with expiry dates.</done>
</task>

## Success Criteria
- [ ] Agent can submit Stage 2 information via a secure one-time token.
- [ ] Documents are stored locally and database references are created with expiry bounds.
- [ ] Status properly transitions to ready for final admin approval.
