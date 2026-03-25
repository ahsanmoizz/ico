---
phase: 6
plan: 2
wave: 2
---

# Plan 6.2: Viem Polling & Local Redis Caching

## Objective
Develop the isolated backend EVM polling engine that securely surveys live token balances using Web3 protocols.

## Context
- `packages/backend/src/services/blockchain.service.ts`
- `packages/backend/src/controllers/blockchain.controller.ts`

## Tasks

<task type="auto">
  <name>EVM Polling Core (Viem)</name>
  <files>packages/backend/src/services/blockchain.service.ts, packages/backend/package.json</files>
  <action>
    - Ensure `viem` is installed within the Monorepo backend layer.
    - Craft a robust `BlockchainService` that reads Admin RPC configurations from the `CoinService`.
    - Dynamically poll native network balances formatting wei conversions back to the raw token string values.
  </action>
  <verify>RPC calls execute dynamically handling exponential fallbacks implicitly if rate throttled natively.</verify>
  <done>Node securely extracts blockchain data directly correlating to Agent addresses.</done>
</task>

<task type="auto">
  <name>Redis Caching Implementation</name>
  <files>packages/backend/src/services/blockchain.service.ts</files>
  <action>
    - Wrap the `getWalletBalance` execution inside a Redis `GET` layer.
    - Set aggressive Time-To-Live (TTL) variables matching the network latency expectations (e.g. 1-2 minutes).
    - Provide an abstracted `getAggregatedAgentBalance` returning instantaneous cached arrays without hanging the HTTP sockets.
  </action>
  <verify>The first hit takes >50ms whereas the second cached hit returns <5ms.</verify>
  <done>Frontend directory traffic handles thousands of concurrent visitors tracking coin data securely without breaking EVM rate boundaries.</done>
</task>
