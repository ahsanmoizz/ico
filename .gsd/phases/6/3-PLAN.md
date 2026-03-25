---
phase: 6
plan: 3
wave: 3
---

# Plan 6.3: Visitor Directory Injection Integration

## Objective
Connect the previously mocked Visitor Next.js pages strictly up towards the authenticated Live Node balances.

## Context
- `packages/frontend/src/app/directory/page.tsx`
- `packages/frontend/src/app/agents/[id]/page.tsx`
- `packages/frontend/src/components/Directory/AgentCard.tsx`

## Tasks

<task type="auto">
  <name>Directory Aggregator Sync</name>
  <files>packages/frontend/src/app/directory/page.tsx</files>
  <action>
    - Alter the frontend data fetch to include the aggregate `totalDailyBalance` nested array parsed from the `BlockchainService`.
    - Update React contexts to pass the true integer values down.
  </action>
  <verify>Next.js directory hydration renders the strict database numbers across the grid without layout shifts.</verify>
  <done>Visitors globally parse the accurate size of agent asset holdings.</done>
</task>

<task type="auto">
  <name>Map Markers & Profile Polishing</name>
  <files>packages/frontend/src/components/Map/MarkerPopup.tsx, packages/frontend/src/app/agents/[id]/page.tsx</files>
  <action>
    - Route the live coin variables directly against the Leaflet map bounds dynamically updating numbers on scroll.
    - Inject an `Admin Pricing` module inside the localized Profile pages reflecting the secondary configuration requirements (REQ-10).
  </action>
  <verify>The UI visually reflects correct balance representations and formatting logic handles empty un-mounted wallets smoothly preventing crashes.</verify>
  <done>Phase 6 concludes fully surfacing the economic trust layer.</done>
</task>
