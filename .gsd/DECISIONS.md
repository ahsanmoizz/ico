# DECISIONS.md — Architecture Decision Records

> Track key technical and design decisions with rationale.

## Format

| ID | Date | Decision | Context | Rationale | Status |
|----|------|----------|---------|-----------|--------|
| ADR-001 | 2026-03-25 | Use Node.js + Express/Fastify as backend | Multiple options considered (Laravel, Python, Node.js) | Unified JS ecosystem with React frontend, easier hiring, single language across stack | Accepted |
| ADR-002 | 2026-03-25 | Use public OSM tile servers + Leaflet | Self-hosted vs. public tile servers | Self-hosting requires 70GB+ planet data and significant infra; public servers are free, reliable, and meet all requirements | Accepted |
| ADR-003 | 2026-03-25 | Self-host coturn for TURN/STUN | Self-hosted vs. third-party WebRTC service | User has own VPS, avoids vendor lock-in and recurring costs | Accepted |
| ADR-004 | 2026-03-25 | Design OTP as pluggable adapter | 2factor.in pending approval | Allows swapping OTP providers without code changes; 2factor.in primary, fallback ready | Accepted |
| ADR-005 | 2026-03-25 | PostgreSQL as primary database | Requirements include complex relational data, audit trails, no deletes | Full ACID, mature, strong JSON support, PostGIS potential for geo queries | Accepted |
| ADR-006 | 2026-03-25 | VP8 video codec for WebRTC | Specified in SRS | Royalty-free, wide browser support, sufficient quality for verification calls | Accepted |
