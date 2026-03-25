---
phase: 3
plan: 4
wave: 2
---

# Plan 3.4: Data Export & Geographic Controls

## Objective
Enable data portability through CSV exports for all active agents and allow bulk geographic visibility controls.

## Context
- .gsd/SPEC.md

## Tasks

<task type="auto">
  <name>CSV Export Engine</name>
  <files>packages/backend/src/services/export.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Install raw `json2csv` or write a minimal custom formatting utility in `export.service.ts`.
    - Build `exportAgentsCsv(filters)`. It must query the DB, flatten relations (e.g., Company name, main Location), and return a CSV string buffered for download.
    - Setup `GET /api/admin/export/agents`. It should accept optional `startDate` and `endDate` query params.
    - Map `res.setHeader()` to trigger an attachment download (`text/csv`).
  </action>
  <verify>Ensure CSV generation does not memory spike and streams or buffers safely.</verify>
  <done>Export endpoint securely generates CSV metadata downloads.</done>
</task>

<task type="auto">
  <name>Geographic Bulk Visibility</name>
  <files>packages/backend/src/services/admin.service.ts, packages/backend/src/routes/admin.routes.ts</files>
  <action>
    - Extend `AdminService` with `bulkUpdateAgentVisibility(country, state, isVisible)`.
    - Execute a bulk SQL `UPDATE` to pause/hide all agents in a specific geographic region (if required by legal constraints).
    - Map to `POST /api/admin/visibility/bulk` with standard `requireRole('admin')`.
  </action>
  <verify>Check Drizzle ORM update syntax for bulk matching criteria.</verify>
  <done>Bulk geographic visibility toggling functions efficiently.</done>
</task>

## Success Criteria
- [ ] Large agent datasets can be cleanly exported to CSV.
- [ ] Regional visibility locks can be triggered via a single API call.
