---
phase: 4
plan: 4
wave: 3
---

# Plan 4.4: Dynamic CMS Pages

## Objective
Implement dynamic rendering of CMS content driven by the backend `pages` table.

## Context
- .gsd/SPEC.md
- packages/frontend/src/app/[slug]/page.tsx

## Tasks

<task type="auto">
  <name>Slug Catcher & CMS Renderer</name>
  <files>packages/frontend/src/app/[slug]/page.tsx, packages/frontend/src/components/CMS/RichTextRenderer.tsx</files>
  <action>
    - Build a dynamic Next.js App Router slug `[slug]/page.tsx` that fetches `GET /api/public/cms/pages/:slug`.
    - If a slug does not exist, throw natively to a `notFound()` Next.js 404 page.
    - Build `RichTextRenderer` to safely inject `contentHtml` provided by the backend, utilizing `dangerouslySetInnerHTML` combined with basic sanitization (e.g. `isomorphic-dompurify`).
    - Integrate the premium Tailwind typography plugin (`@tailwindcss/typography`) to effortlessly style the injected raw HTML (`prose`).
  </action>
  <verify>Navigate to a test slug like `/privacy-policy` to ensure standard HTML headers format nicely.</verify>
  <done>Frontend instantly reflects Admin Panel CMS changes for static content.</done>
</task>

## Success Criteria
- [ ] Text styling within custom pages looks premium and consistent.
- [ ] Missing slugs accurately yield a 404.
