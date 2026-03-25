---
phase: 5
plan: 2
wave: 2
---

# Plan 5.2: The Agent Portal & Document Handling

## Objective
Establish the primary authenticated dashboard layout and implement the crucial Stage 2 Document and Image upload mechanics.

## Context
- .gsd/SPEC.md
- packages/frontend/src/app/portal/layout.tsx

## Tasks

<task type="auto">
  <name>Portal Layout & Settings View</name>
  <files>packages/frontend/src/app/portal/layout.tsx, packages/frontend/src/app/portal/settings/page.tsx, packages/frontend/src/components/Portal/Sidebar.tsx</files>
  <action>
    - Create a persistent `Sidebar` containing navigation links to `Dashboard`, `Uploads`, `Inbox`, and `Settings`.
    - Implement `settings/page.tsx` allowing agents to toggle their privacy visibility fields (`showEmail`, `showPhone`, etc.).
    - Hydrate the layout with the current authenticated User Profile context via a React Context Manager or direct layout data fetch.
  </action>
  <verify>The Sidebar and Header persist consistently across all portal sub-routes.</verify>
  <done>Agents have visual control over their account visibility.</done>
</task>

<task type="auto">
  <name>Stage 2 Document & Media Uploads</name>
  <files>packages/frontend/src/app/portal/documents/page.tsx, packages/frontend/src/components/Forms/FileUploadArea.tsx</files>
  <action>
    - Build a modern drag-and-drop `FileUploadArea` capable of accepting PDFs and JPEGs.
    - Wire uploads to `POST /api/agents/me/documents` utilizing `multipart/form-data`.
    - Provide clear UI indicators showing which documents are `pending`, `approved`, or `rejected`.
  </action>
  <verify>File buffers encode successfully and upload to the Phase 2 backend without Multer crashing.</verify>
  <done>Agents can fulfill their strict KYC/Moderation requirements directly from their portal.</done>
</task>

## Success Criteria
- [ ] The dashboard loads incredibly fast natively using App Router layouts.
- [ ] Binary uploads transmit securely to the backend infrastructure.
