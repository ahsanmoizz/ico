---
phase: 6
plan: 1
wave: 1
---

# Plan 6.1: Blockchain Schemas & Agent Connections

## Objective
Establish the relational structure allowing agents to attach multi-chain EVM wallet addresses to their profile.

## Context
- `packages/backend/src/db/schema/agent_wallets.ts`
- `packages/backend/src/services/agent_wallet.service.ts`
- `packages/frontend/src/app/portal/finance/page.tsx`

## Tasks

<task type="auto">
  <name>Database Wallets Migration</name>
  <files>packages/backend/src/db/schema/agent_wallets.ts, packages/backend/src/db/schema/index.ts</files>
  <action>
    - Build Drizzle-ORM schema for `agent_wallets` capturing `id`, `agentId`, `coinNetworkId` (nullable, for shared EVM mode), and `walletAddress`.
    - Enforce a Postgres constraint preventing duplicate addresses per network.
    - Run the migration generator natively.
  </action>
  <verify>Database natively persists the wallet connection columns without conflict.</verify>
  <done>Backend understands what addresses belong to the agents.</done>
</task>

<task type="auto">
  <name>Portal Finance Interface</name>
  <files>packages/frontend/src/app/portal/finance/page.tsx</files>
  <action>
    - Create a React client dashboard allowing connected agents to input their public `0x` addresses.
    - Connect the submission dispatch to a new secured `/api/agents/me/wallets` endpoint.
    - Supply a toggle enabling agents to share the wallet systematically across all Admin-configured active chains.
  </action>
  <verify>React component loads seamlessly inside the Edge-protected Portal layout.</verify>
  <done>Agents can dictate where their network tokens reside on-chain.</done>
</task>
