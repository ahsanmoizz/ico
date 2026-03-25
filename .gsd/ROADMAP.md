# ROADMAP.md

> **Current Phase**: Not started
> **Milestone**: v1.0 — Production Launch

## Must-Haves (from SPEC)

- [ ] Agent registration with double-approval workflow (individual + company)
- [ ] Visitor search by location (map + list)
- [ ] Admin panel with CMS, agent lifecycle, employee management
- [ ] Messaging system (visitor → agent, admin oversight)
- [ ] WebRTC video verification (admin team ↔ agent)
- [ ] On-chain DAILY wallet balance display
- [ ] OWASP-aligned security with mTLS and RBAC
- [ ] Self-hosted VPS deployment with SSL

## Phases

### Phase 1: Foundation & Project Scaffolding
**Status**: ✅ Complete
**Objective**: Set up monorepo structure, database schema, authentication system, and development tooling.

**Deliverables:**
- Monorepo with `packages/backend`, `packages/frontend`, `packages/shared`
- PostgreSQL schema design (all tables: users, agents, companies, documents, messages, notes, pages, settings, audit_logs)
- Authentication system with JWT + refresh tokens, password hashing (Argon2)
- RBAC middleware (visitor, agent, admin, employee roles)
- Express/Fastify API scaffolding with validation, error handling, rate limiting
- Docker Compose for local development (Node.js + PostgreSQL + Redis)
- ESLint, Prettier, TypeScript configuration

**Requirements**: Foundation for all subsequent phases

---

### Phase 2: Agent Registration & Profile Management
**Status**: ✅ Complete
**Objective**: Complete agent onboarding flow with two-stage registration, document uploads, and profile management.

**Deliverables:**
- Stage 1 registration form (individual + company variants)
- Selfie/logo upload with image processing
- Admin pre-approval notification + approval link generation
- Stage 2 registration form (post-approval, prefilled, document uploads)
- Document upload system (PDF, JPEG) with expiry date tracking
- 30-day document expiry email reminders (cron job)
- Agent login + dashboard
- Profile privacy settings (per-field show/hide radio buttons)
- Profile update flows (email OTP re-verify, address with new document, WhatsApp update)
- Map-based location picker for office/service area

**Requirements**: REQ-01 (Agent Registration), REQ-02 (Document Upload)

---

### Phase 3: Admin Panel — Core Management
**Status**: ⬜ Not Started
**Objective**: Admin panel with agent lifecycle management, employee system, and CMS.

**Deliverables:**
- Admin login (secure, rate-limited)
- Agent management dashboard (list with status filters: pending/approved/rejected/banned/exited)
- Double-approval workflow UI (pre-approve → final approve)
- Document review interface (view uploaded docs, approve/reject)
- Image moderation center (bulk view, approve/disapprove, ban from frontend)
- Employee management (invite by email, assign permissions, pause/hibernate/enable)
- Granular permission system (document verification, agent approval, video verification, image moderation)
- CMS: Rich text editor (add/edit/delete frontend pages)
- Coin network configuration (add/pause/remove coin networks, set pricing)
- Agent visibility controls (single/bulk/geographic block/enable)
- Data export: CSV download with date-range filtering, full DB backup

**Requirements**: REQ-03 (Admin Panel), REQ-04 (Employee Management), REQ-05 (CMS)

---

### [x] Phase 4: Visitor Frontend — Next.js Application (Search, Map, Messaging)
**Status**: ⬜ Not Started
**Objective**: Public-facing visitor experience with agent search, map, list view, and profile pages.

**Deliverables:**
- Home page rendering CMS-managed content
- Agent search: cascading filters (country → state → city → area)
- Map view: Leaflet + public OSM tiles, clickable agent markers with mini-profile popups
- List view: sortable/filterable table with pagination
- Agent profile page: details, contact info, service area, coin balances, pricing
- Online status indicators (green/orange/red dots) — real-time via WebSocket
- Responsive design for desktop and mobile browsers
- SEO metadata for public pages

**Requirements**: REQ-06 (Visitor Search), REQ-07 (Map Integration)

---

### [x] Phase 5: Agent Portal & Messaging System
**Status**: ⬜ Not Started
**Objective**: Full messaging pipeline from visitor to agent with admin oversight.

**Deliverables:**
- Multi-agent message cart (select agents, add more, then compose message)
- Visitor data capture: IP/country (auto), WhatsApp (optional), email (OTP-verified), location (mandatory), message text
- OTP verification flow (2factor.in integration, pluggable adapter)
- Message delivery to selected agents + admin/employee copy
- Agent inbox: red dot unread count, message status tracking (contacting/contacted/completed)
- Agent notes system (per-message contact notes)
- Admin message dashboard: view all messages, attendance status (red/yellow/green), transfer messages between agents
- Admin → agent messaging
- System messages (verification notices, document reminders)

**Requirements**: REQ-08 (Messaging), REQ-09 (OTP Verification)

---

### Phase 6: Blockchain Integration
**Status**: ⬜ Not Started
**Objective**: Display real-time DAILY token balances and admin-configured pricing on agent profiles.

**Deliverables:**
- EVM RPC integration (ethers.js or viem) for DAILY chain
- Real-time wallet balance query per agent
- Balance caching layer (Redis, configurable TTL)
- Admin coin pricing management (set/update prices per coin)
- Multi-coin support: admin adds coin networks, agent adds wallet address per coin
- Shared wallet address support (one address, multiple coins)
- Balance + pricing display on agent profiles (list view + map view)
- Error handling for RPC failures (graceful degradation)

**Requirements**: REQ-10 (Blockchain Integration)

---

### Phase 7: WebRTC Video Verification
**Status**: ⬜ Not Started
**Objective**: Live video verification calls between admin team and agents with document capture.

**Deliverables:**
- coturn TURN/STUN server setup on VPS
- WebRTC signaling server (Node.js + Socket.IO)
- VP8 video codec configuration
- Agent queue system: schedule verification slot from admin-set calendar
- Admin queue dashboard: view waiting agents, accept by schedule or random, queue position display
- 1-to-N video call (admin team can join)
- In-call features: video + audio + text chat overlay
- Image capture during call (multiple captures, auto-stored in agent profile)
- Admin/employee ID capture for audit trail
- Queue management: broadcast common message to all waiting agents
- Calendar integration: admin sets available days/times, agents book slots
- "Stay in bright light" notice to agents before call

**Requirements**: REQ-11 (Video Verification)

---

### Phase 8: Security Hardening & Compliance
**Status**: ⬜ Not Started
**Objective**: Production-grade security aligned to OWASP standards with mTLS, encryption, and monitoring.

**Deliverables:**
- mTLS between services (consider service mesh or manual cert management)
- PKI lifecycle: key rotation, certificate management, revocation
- Input validation/sanitization (server-side, all endpoints)
- CSP headers, CSRF tokens, XSS protection
- SQL injection prevention (parameterized queries via ORM)
- Rate limiting refinement per endpoint
- SSRF protection (outbound request validation, allowlists)
- Data encryption at rest (PostgreSQL-level + application-level for sensitive fields)
- Tamper-evident audit logs (append-only, timestamped)
- Monitoring dashboards + anomaly alerts
- Incident response runbooks
- Secret management (environment-based, rotation schedule)
- RBAC + ABAC enforcement on all sensitive endpoints
- Security scan (OWASP ZAP baseline)

**Requirements**: REQ-12 (Security)

---

### Phase 9: Deployment & Infrastructure
**Status**: ⬜ Not Started
**Objective**: Production deployment on self-hosted VPS with full infrastructure stack.

**Deliverables:**
- VPS provisioning and hardening (disable unnecessary ports/services)
- Docker Compose production stack (Node.js, PostgreSQL, Redis, coturn, Nginx)
- Nginx reverse proxy with SSL termination (Let's Encrypt)
- Domain DNS configuration
- PostgreSQL production config (connection pooling, backups)
- Automated backup system (database + uploaded files)
- Log aggregation and monitoring
- Health check endpoints
- Zero-downtime deployment strategy
- coturn production configuration

**Requirements**: REQ-13 (Deployment)

---

### Phase 10: Integration Testing & Launch Prep
**Status**: ⬜ Not Started
**Objective**: End-to-end testing, performance tuning, and launch readiness.

**Deliverables:**
- End-to-end test suite (agent registration → approval → visitor search → messaging → video verification)
- Load testing (API endpoints, WebSocket connections, WebRTC capacity)
- Security penetration testing (OWASP ZAP scan)
- Performance optimization (query optimization, caching, CDN for static assets)
- Documentation (API docs, deployment guide, admin manual)
- Final data migration / seed scripts
- Launch checklist sign-off

**Requirements**: All REQs validated
