---
phase: 3
plan: 3
wave: 2
---

# Plan 3.3: CMS & Coin Configuration APIs

## Objective
Provide APIs to manage dynamic frontend pages (CMS) and EVM blockchain integrations (Coin Networks & Prices).

## Context
- .gsd/SPEC.md
- packages/backend/src/db/schema/pages.ts
- packages/backend/src/db/schema/coin-networks.ts

## Tasks

<task type="auto">
  <name>CMS Management APIs</name>
  <files>packages/backend/src/services/cms.service.ts, packages/backend/src/routes/admin.routes.ts, packages/backend/src/validators/admin.validators.ts</files>
  <action>
    - Create `CmsService` to handle full CRUD operations for `pages`.
    - Create validators for Page payload (`title`, `slug`, `contentHtml`, `isPublished`).
    - Mount `GET`, `POST`, `PUT`, `DELETE` on `/api/admin/cms/pages`.
    - Secure routes with `requireRole('admin')` (only super admins can change front pages).
  </action>
  <verify>Check CMS endpoints and payload schemas exist.</verify>
  <done>Frontend content can be managed via API.</done>
</task>

<task type="auto">
  <name>Coin Network & Setup APIs</name>
  <files>packages/backend/src/services/coin.service.ts, packages/backend/src/routes/admin.routes.ts, packages/backend/src/validators/admin.validators.ts</files>
  <action>
    - Create `CoinService` for CRUD on `coin_networks`.
    - Endpoints manage networks (chainId, rpcUrl, currencySymbol, isTestnet) and token prices.
    - Mount `POST`, `PUT`, `GET` on `/api/admin/coins`.
    - Secure with `requireRole('admin')`.
  </action>
  <verify>Coin service logic correctly parses and stores EVM RPC data.</verify>
  <done>Admin API can prime blockchain networks for Phase 6 usage.</done>
</task>

## Success Criteria
- [ ] Full CRUD functionality available for the frontend CMS.
- [ ] Coin network scaffolding exists to inject networks into the database.
