---
phase: 3
plan: 2
wave: 1
---

# Plan 3.2: Image & Document Moderation APIs

## Objective
Establish a centralized queue for verifying agent identity documents (ID, Certs) and moderating public images before they appear on the frontend.

## Context
- .gsd/SPEC.md
- packages/backend/src/db/schema/documents.ts
- packages/backend/src/db/schema/agent-images.ts

## Tasks

<task type="auto">
  <name>Document Moderation APIs</name>
  <files>packages/backend/src/services/moderation.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Create `ModerationService` to handle `getPendingDocuments(query)` (limit, offset) and `moderateDocument(docId, action, adminId)`.
    - `moderateDocument` updates document `status` to `approved` or `rejected`.
    - Mount `GET /api/admin/moderation/documents` and `POST /api/admin/moderation/documents/:id/action`.
    - Secure routes with `requirePermission('canVerifyDocuments')`.
  </action>
  <verify>Check compilation passes and services integrate tightly with DB queries.</verify>
  <done>Admin API serves paginated pending documents and accepts moderation actions.</done>
</task>

<task type="auto">
  <name>Image Moderation APIs</name>
  <files>packages/backend/src/services/moderation.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Extend `ModerationService` with `getPendingImages(query)` and `moderateImage(imageId, action, adminId)`.
    - `moderateImage` changes image `status` to `approved`, `rejected`, or `banned`.
    - Mount `GET /api/admin/moderation/images` and `POST /api/admin/moderation/images/:id/action`.
    - Secure routes with `requirePermission('canModerateImages')`.
  </action>
  <verify>Check endpoints are correctly configured on the router.</verify>
  <done>Images go through an isolated moderation queue before frontend projection.</done>
</task>

## Success Criteria
- [ ] Documents can be explicitly approved/rejected by verified employees.
- [ ] Images have dedicated list and action endpoints.
