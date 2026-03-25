---
phase: 2
plan: 4
wave: 3
---

# Plan 2.4: Email Service & Expiry Cron Jobs

## Objective
Provide outbound notification capabilities through Nodemailer and schedule recurring cron tasks to keep agents informed of document compliance.

## Context
- .gsd/SPEC.md
- packages/backend/src/db/schema/documents.ts

## Tasks

<task type="auto">
  <name>Email Service & Nodemailer</name>
  <files>packages/backend/src/services/email.service.ts, packages/backend/.env.example</files>
  <action>
    - Setup Nodemailer with SMTP transport (load credentials from `process.env`).
    - Create methods: `sendStage2Link(email, token)`, `sendDocumentExpiryWarning(email, docName, daysLeft)`.
    - Add dummy/console-fallback transport if SMTP is not configured in local `.env`.
  </action>
  <verify>Email service initializes without throwing if env is missing, falling back to logger.</verify>
  <done>Email wrapper properly logs or dispatches messages.</done>
</task>

<task type="auto">
  <name>Document Expiry Cron Job</name>
  <files>packages/backend/src/cron/document-expiry.cron.ts, packages/backend/src/server.ts, packages/backend/package.json</files>
  <action>
    - Install `node-cron`.
    - Create a scheduled job (e.g., running every day at 00:00 midnight) in `document-expiry.cron.ts`.
    - Query logic: Find all documents in `approved` status where `expiryDate` is between 30 and 31 days from `NOW()`, and `expiryReminderSent = false`.
    - Send email warning to the associated user's email via the `EmailService`.
    - Update `expiryReminderSent = true`.
    - Import and start the cron runner inside `server.ts` upon successful db connection initialization.
  </action>
  <verify>Cron logic compiles and mounts to the server stack.</verify>
  <done>Cron job correctly queries specific expiry windows and triggers the email service.</done>
</task>

## Success Criteria
- [ ] System is capable of sending outbound emails.
- [ ] Scheduled recurring task actively tracks 30-day compliance windows and flags documents in the DB.
