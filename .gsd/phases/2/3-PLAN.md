---
phase: 2
plan: 3
wave: 3
---

# Plan 2.3: Agent Profile Management & Settings

## Objective
Implement the authenticated dashboard API where an approved (or active) agent configures their profile privacy, viewing preferences, and amends contact information.

## Context
- .gsd/SPEC.md
- packages/shared/src/types/agent.types.ts

## Tasks

<task type="auto">
  <name>View & Update Profile</name>
  <files>packages/backend/src/routes/agent.routes.ts, packages/backend/src/services/profile.service.ts</files>
  <action>
    - Create `GET /api/agents/me`. Responds with fully joined Agent data (including companies, documents, wallet info) based on `req.user.userId`.
    - Create `PATCH /api/agents/me`. Allows updating `PrivacySettings` (showFirstName, showHomeAddress, etc.). Allows updating WhatsApp, location coordinates.
    - Secure these routes with standard `authenticate` and `requireRole('agent')`.
    - Ensure fields that require re-verification (like formal Name changes) cannot be modified via this endpoint directly without admin intervention.
  </action>
  <verify>Endpoints are secured and update only allowed fields.</verify>
  <done>Agent profile fetching and privacy toggles update successfully.</done>
</task>

<task type="auto">
  <name>Document Replacement</name>
  <files>packages/backend/src/routes/agent.routes.ts, packages/backend/src/services/document.service.ts</files>
  <action>
    - Create `POST /api/agents/me/documents` for uploading replacement documents (e.g., renewed ID).
    - Previous documents of the same type should be marked as overwritten/deleted or simply have a new record inserted while keeping the old one for audit purposes (append-only preference).
    - Status of the new document is `pending`.
  </action>
  <verify>Agent can submit new documents post-approval.</verify>
  <done>New document records are tied to the agent successfully.</done>
</task>

## Success Criteria
- [ ] Agents can securely fetch their profile data.
- [ ] Agents can toggle privacy metrics affecting what public visitors see.
- [ ] Agents can replace expiring documents through their dashboard.
