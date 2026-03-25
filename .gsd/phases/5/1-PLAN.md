---
phase: 5
plan: 1
wave: 1
---

# Plan 5.1: Agent Authentication & Registration

## Objective
Implement the initial React components and auth guards for Agent registration (Stage 1) and standard JWT login.

## Context
- .gsd/SPEC.md
- packages/frontend/src/app/(auth)/login/page.tsx
- packages/frontend/src/app/(auth)/register/page.tsx

## Tasks

<task type="auto">
  <name>Login System & API Adaptors</name>
  <files>packages/frontend/src/app/(auth)/login/page.tsx, packages/frontend/src/lib/api/auth.ts, packages/frontend/src/middleware.ts</files>
  <action>
    - Build a premium Tailwind login form (Email & Password).
    - Implement the `auth.ts` service wrapping `axios` to POST to `/api/auth/login`.
    - Setup `middleware.ts` in Next.js to intercept requests to `/portal/*` and redirect to `/login` if no valid session token (JWT) is present in cookies.
  </action>
  <verify>Navigating to `/portal` unauthenticated redirects to `/login`.</verify>
  <done>Agents have a secure entrypoint into their dedicated dashboard.</done>
</task>

<task type="auto">
  <name>Stage 1 Registration Wizard</name>
  <files>packages/frontend/src/app/(auth)/register/page.tsx</files>
  <action>
    - Build a multi-step component switching cleanly between `Individual` and `Company` requirements.
    - Fields: Base credentials (email, password), Demographic data (Name, DOB, Addresses), and Contact info.
    - Submit to `/api/auth/register` and route the user to an "Awaiting Pre-Approval" holding screen.
  </action>
  <verify>Form validates cleanly before submission and pushes data optimally without unhandled rejections.</verify>
  <done>New agents can enter the Phase 2 backend lifecycle independently.</done>
</task>

## Success Criteria
- [ ] Visitors can successfully register and login.
- [ ] The `portal/` route namespace is strictly guarded by Next.js middleware.
