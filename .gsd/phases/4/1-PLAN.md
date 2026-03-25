---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: Next.js Foundation & Shared Utilities

## Objective
Initialize the React frontend application inside the `packages/frontend` directory, configure Tailwind CSS for premium aesthetics, and setup the navigational shell.

## Context
- .gsd/SPEC.md
- packages/frontend/

## Tasks

<task type="auto">
  <name>Next.js App Router Scaffolding</name>
  <files>packages/frontend/package.json, packages/frontend/next.config.mjs, packages/frontend/src/app/layout.tsx, packages/frontend/src/app/page.tsx</files>
  <action>
    - Ensure `npx create-next-app@latest .` is executed safely or manually setup `next`, `react`, and `react-dom`.
    - Configure Tailwind CSS (`tailwind.config.mjs`, `postcss.config.js`, `globals.css`) with premium color tokens (vibrant dark mode, Inter font).
    - Setup generic API client (`axios` or `fetch`) wrapper pointing to `NEXT_PUBLIC_API_URL`.
    - Build `src/app/layout.tsx` (the root layout) and a placeholder `src/app/page.tsx` with a premium Landing Hero section.
  </action>
  <verify>Check `npm run build` succeeds internally and layout compiles.</verify>
  <done>Frontend Next.js app exists and handles root routing with Tailwind styling.</done>
</task>

<task type="auto">
  <name>Global Layout & Navigational Shell</name>
  <files>packages/frontend/src/components/Layout/Navbar.tsx, packages/frontend/src/components/Layout/Footer.tsx, packages/frontend/src/components/Layout/MobileMenu.tsx</files>
  <action>
    - Create a responsive glassmorphic `Navbar` with links to `/directory`, `/#about`, and generic `/[slug]`.
    - Create a responsive `Footer` capturing platform links.
    - Implement a `MobileMenu` component using Framer Motion (or pure CSS transitions) for small device compatibility.
    - Inject these into the root `layout.tsx`.
  </action>
  <verify>Ensure hydration works perfectly and UI mounts.</verify>
  <done>Visitors have access to static navigation to easily traverse the application.</done>
</task>

## Success Criteria
- [ ] `packages/frontend` compiles successfully using Next.js.
- [ ] Premium design system (Tailwind) is available globally.
- [ ] API URL environment variables are wired to a central fetch client.
