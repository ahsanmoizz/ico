---
phase: 5
plan: 3
wave: 3
---

# Plan 5.3: Messaging Inbox & Notes

## Objective
Develop the centralized communication hub where Agents review OTP-verified leads from the visitor frontend.

## Context
- .gsd/SPEC.md
- packages/frontend/src/app/portal/inbox/page.tsx

## Tasks

<task type="auto">
  <name>Agent Inbox Interface</name>
  <files>packages/frontend/src/app/portal/inbox/page.tsx, packages/frontend/src/components/Portal/MessageList.tsx</files>
  <action>
    - Fetch and display visitor messages utilizing a two-pane layout (List on left, detail view on right).
    - Implement the logic to demarcate read vs unread messages (and trigger the red dot counter in the Sidebar).
    - Parse sender location, IP, and contact strings safely inside the detail pane.
  </action>
  <verify>Selecting a message thread accurately portrays the entire payload sent by the visitor.</verify>
  <done>Agents have a streamlined CRM hub to interact with leads.</done>
</task>

<task type="auto">
  <name>Persistent Agent Notes</name>
  <files>packages/frontend/src/components/Portal/NotesEditor.tsx</files>
  <action>
    - Implement a small text-area attached to each specific message thread where agents can write tracking notes.
    - Trigger `PATCH /api/agents/me/messages/:id/notes` automatically on `onBlur` for friction-less saving.
  </action>
  <verify>Typing a note and refreshing the page preserves the note string seamlessly.</verify>
  <done>Agents can organize and track their client interactions.</done>
</task>

## Success Criteria
- [ ] Messages from the Visitor Directory surface cleanly in the Inbox.
- [ ] Internal CRM notes persist flawlessly to the database.
