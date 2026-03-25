---
phase: 4
plan: 3
wave: 3
---

# Plan 4.3: Agent Profiles & Visitor Messaging

## Objective
Build the specific agent detail view and the OTP-guarded message form allowing visitors to contact agents directly.

## Context
- .gsd/SPEC.md
- packages/frontend/src/app/agents/[id]/page.tsx

## Tasks

<task type="auto">
  <name>Agent Public Profile</name>
  <files>packages/frontend/src/app/agents/[id]/page.tsx, packages/frontend/src/components/Profile/ProfileHeader.tsx, packages/frontend/src/components/Profile/PrivacyShield.tsx</files>
  <action>
    - Fetch a single agent's public details via Server-Side Rendering (SSR).
    - Render `ProfileHeader` (avatar, name bounds, status).
    - Respect Agent Privacy Settings: Redact/hide email, whatsapp, and addresses if the agent disabled them via `PrivacyShield` mapping.
  </action>
  <verify>Public profile respects agent privacy variables natively.</verify>
  <done>Detailed metadata for individual agents is visible.</done>
</task>

<task type="auto">
  <name>Visitor Message Form & OTP Logic</name>
  <files>packages/frontend/src/components/Forms/VisitorMessageForm.tsx, packages/frontend/src/lib/api/messaging.ts</files>
  <action>
    - Build a multi-step form: Step 1 (Message, Sender Email) -> Step 2 (Verify OTP).
    - Wire API calls to backend to request OTP and finalize message delivery.
    - Provide success/failure toast notifications natively.
  </action>
  <verify>Form state transitions correctly between composition and OTP verification.</verify>
  <done>Visitors have a secure channel to contact agents.</done>
</task>

## Success Criteria
- [ ] The public agent route reliably resolves and hides private data.
- [ ] OTP messaging state is entirely controllable from the frontend UI.
