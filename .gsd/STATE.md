# STATE.md — Project Memory

> **Last Updated**: 2026-03-25

## Current Status

- **Phase**: 1 (Foundation & Project Scaffolding)
- **Milestone**: v1.0
- **Task**: Planning complete
- **Status**: Ready for execution
- **Blockers**: None

## Active Context

- Tech stack: Node.js (Express/Fastify) + React + PostgreSQL
- Blockchain: EVM-based DAILY chain (real-time wallet queries)
- Video: WebRTC with VP8, self-hosted coturn on VPS
- Maps: Leaflet + public OSM tile servers
- OTP: 2factor.in (pending approval, pluggable adapter design)
- Deployment: Self-hosted VPS with own domain

## Phase 1 Plans

| Plan | Name | Wave | Status |
|------|------|------|--------|
| 1.1 | Monorepo Scaffolding & Tooling | 1 | Ready |
| 1.2 | PostgreSQL Schema Design | 1 | Ready |
| 1.3 | Authentication System (JWT + Argon2 + RBAC) | 2 | Ready |
| 1.4 | API Scaffolding & Middleware Stack | 2 | Ready |
| 1.5 | Docker Compose & Dev Environment | 2 | Ready |

## Key Decisions

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-03-25 | Node.js backend (not Laravel/Python) | Unified JS ecosystem with React frontend |
| 2026-03-25 | Public OSM tiles (not self-hosted) | Avoids 70GB+ storage overhead, same UX |
| 2026-03-25 | Self-hosted coturn for WebRTC | User has own VPS, avoids third-party dependency |
| 2026-03-25 | Pluggable OTP adapter | 2factor.in pending approval, need fallback option |
| 2026-03-25 | Full production build (not MVP) | User requirement: complete, production-grade system |

## Next Steps

1. `/execute 1` — Run all Phase 1 plans
