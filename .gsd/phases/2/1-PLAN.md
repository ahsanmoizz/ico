---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: Stage 1 Registration & Pre-Approval APIs

## Objective
Implement early onboarding intake. Visitors submit their initial details + selfie/logo to trigger the pre-approval workflow. Admin gains the ability to pre-approve (generating a Stage 2 link) or reject the application.

## Context
- .gsd/SPEC.md (Agent Onboarding & Verification)
- packages/shared/src/types/agent.types.ts
- packages/backend/src/db/schema/agents.ts

## Tasks

<task type="auto">
  <name>Stage 1 Registration Route</name>
  <files>packages/backend/src/services/agent.service.ts, packages/backend/src/routes/agent.routes.ts, packages/backend/src/utils/upload.ts</files>
  <action>
    - Setup multer utility in `utils/upload.ts` for handling image uploads (saved to `./uploads/` restricted to max 5MB, jpeg/png/webp only).
    - Implement `AgentService.registerStage1` method. Must handle user creation (if doesn't exist) and agent creation with payload.
    - Setup `POST /api/agents/register/stage1` route. Use `multer.single('photo')`. Handle both individual and company forms strictly. Agent status defaults to `pending_pre_approval`.
  </action>
  <verify>Check endpoints exist and compilation passes.</verify>
  <done>Service method and mapped POST route exist and validate input.</done>
</task>

<task type="auto">
  <name>Admin Pre-Approval Routes</name>
  <files>packages/backend/src/services/admin.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Ensure Admin Router is created and mounted in `routes/index.ts`.
    - Secure Admin Router with `requireRole('admin', 'employee')` and `requirePermission('canApproveAgents')`.
    - Implement `POST /api/admin/agents/:id/pre-approve`. Updates status to `pre_approved`. Generates a JWT (Stage 2 token valid for 72hr) via `jwt.ts` utilities. Returns the token.
    - Implement `POST /api/admin/agents/:id/reject`.
  </action>
  <verify>Admin endpoint properly secured and status change logic exists.</verify>
  <done>JWT token generation and DB status updates are correctly wired.</done>
</task>

## Success Criteria
- [ ] Visitors can submit their stage 1 onboarding form with a photo.
- [ ] Admins can pre-approve agents, resulting in a Stage 2 access token.
