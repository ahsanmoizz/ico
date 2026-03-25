---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: Employee & Agent Lifecycle APIs

## Objective
Implement administrative control over employee accounts (inviting, assigning roles) and finalize the double-approval workflow for agents.

## Context
- .gsd/SPEC.md
- packages/backend/src/db/schema/employees.ts
- packages/backend/src/db/schema/agents.ts
- packages/backend/src/services/admin.service.ts

## Tasks

<task type="auto">
  <name>Employee Management APIs</name>
  <files>packages/backend/src/services/employee.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Create `EmployeeService` to handle `inviteEmployee`, `updateEmployeePermissions`, and `toggleEmployeeStatus`.
    - Ensure `inviteEmployee` hashes a generated password, creates a user with `role='employee'`, inserts an `employees` record with boolean permission flags, and optionally triggers an email.
    - Add `POST /api/admin/employees` route. Secure with `requireRole('admin')`.
    - Add `PATCH /api/admin/employees/:id` route for permission/status updates.
  </action>
  <verify>Check routes are mapped and compilation passes.</verify>
  <done>Admins can securely create and manage sub-employees.</done>
</task>

<task type="auto">
  <name>Agent Final Approval & Sanctions</name>
  <files>packages/backend/src/services/admin.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Extend `AdminService` with `finalApproveAgent(agentId, adminId)` to transition `pending_final_approval` to `approved`. Generate password and send welcome email. Update `user.isActive = true`.
    - Extend `AdminService` with `banAgent(agentId, adminId, reason)`, transitioning status to `banned` and setting `user.isActive = false`.
    - Mount `POST /api/admin/agents/:id/approve` and `POST /api/admin/agents/:id/ban` on the admin router.
    - Secure these endpoints with `requirePermission('canApproveAgents')`.
  </action>
  <verify>Check endpoints are secured and state transitions correctly enforce preconditions.</verify>
  <done>Agents can be finalized or banned by admins.</done>
</task>

## Success Criteria
- [ ] Admins can create new employees with granular permissions.
- [ ] Agents who completed Stage 2 can be finally approved.
- [ ] Agent bans correctly deactivate the underlying user login.
