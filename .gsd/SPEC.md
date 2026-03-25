# SPEC.md — Project Specification

> **Status**: `FINALIZED`
> **Project**: Agent Directory Website (DAILY Crypto – ICO)
> **Owner**: Mr. Dias

## Vision

A production-grade, security-hardened web platform where visitors can discover, search, and contact registered DAILY cryptocurrency agents by geographic location. Agents register, verify their identity through document uploads and live WebRTC video calls, and list their services on an interactive OpenStreetMap-powered directory. The platform displays each agent's real-time on-chain DAILY token balance and admin-configured coin pricing. An admin panel provides full lifecycle management of agents (double-approval, banning, image moderation), employee delegation with granular RBAC, CMS-driven frontend content, and complete audit trails with no data deletion.

## Goals

1. **Agent Directory** — Build a searchable, map-based and list-based directory of verified crypto agents filterable by country, state, city, and local area.
2. **Agent Onboarding & Verification** — Implement a multi-stage registration flow (pre-approval → document upload → video verification) for individuals and companies, with double-approval workflow.
3. **Visitor Experience** — Allow visitors to browse agents, view their DAILY wallet balance and coin pricing, and send messages to one or multiple agents with OTP-verified contact details.
4. **Admin & Employee Management** — Full admin panel with CMS (rich text editor), employee management with delegated permissions, agent lifecycle control, image moderation, and data export.
5. **Real-time Video Verification** — WebRTC-powered 1-to-N video calls (admin team ↔ agent) with queue management, scheduling, screen capture, and document verification during call.
6. **Blockchain Integration** — Real-time on-chain EVM wallet balance queries for DAILY token, with admin-configurable pricing and multi-coin support.
7. **Enterprise Security** — OWASP-aligned security with mTLS, RBAC/ABAC, encrypted data at rest and in transit, PKI lifecycle management, tamper-evident audit logs, and incident response.
8. **Self-Hosted Infrastructure** — Full deployment on user's own VPS with PostgreSQL, coturn (TURN/STUN), Nginx reverse proxy, and SSL/TLS.

## Non-Goals (Out of Scope)

- Payment processing / fiat on-ramp (no buying/selling through the platform)
- Mobile native apps (web-responsive only)
- Decentralized identity / DID verification
- Multi-language i18n (English only for v1)
- Self-hosted OSM tile server (will use public tile servers + Leaflet)
- Automated KYC via third-party providers (manual admin verification only)

## Users

| Role | Description |
|------|-------------|
| **Visitor** | Unauthenticated user who browses the directory, searches agents by location, views agent profiles with wallet balances and coin pricing, and sends messages (OTP-verified email required). |
| **Agent (Individual)** | Registers with personal details, uploads ID documents, completes video verification, manages profile privacy settings, responds to visitor messages, and maintains notes. |
| **Agent (Company)** | Same as individual agent but with company-specific fields (company name, directors, incorporation date, board resolution, branch contacts). |
| **Admin** | Super-user who manages all system settings, employees, agents (approve/reject/ban/pause), content pages, coin configurations, scheduling, and data exports. Full audit trail access. |
| **Admin Employee** | Delegated admin with specific permissions: document verification, agent approval, video verification calls, image moderation. Assigned by admin. |

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React (SPA), Leaflet/MapLibre + public OSM tiles |
| **Backend** | Node.js with Express or Fastify |
| **Database** | PostgreSQL with encryption at rest |
| **Real-time** | WebSocket (Socket.IO) for presence/messaging, WebRTC + coturn for video |
| **OTP** | 2factor.in (primary, pending approval) — pluggable adapter |
| **Blockchain** | ethers.js / viem for EVM RPC queries (DAILY chain) |
| **Video Codec** | VP8 |
| **Deployment** | Self-hosted VPS, Nginx, Let's Encrypt SSL, Docker (recommended) |

## Key Features Breakdown

### Frontend (Visitor)

- **Home Page**: CMS-driven content, navigation, images managed by admin
- **Agent Search**: Filter by country → state → city → area; results as list or map pins
- **Map View**: Leaflet + OpenStreetMap with clickable agent markers
- **List View**: Sortable, filterable agent list with pagination
- **Agent Profile**: Name, location, contact info, area of service, coin balances, pricing
- **Messaging**: Cart-like multi-agent selection; captures visitor IP/country, WhatsApp (optional), verified email (OTP), location (mandatory), message text
- **Online Status**: Green (online), orange (last seen), red (inactive > X days, admin-configured)

### Agent Portal

- **Registration (2-stage)**:
  - Stage 1 (Pre-approval): Basic details + selfie/logo, separate forms for individual vs. company
  - Stage 2 (Post-approval link): Full details, document uploads with expiry dates, verification selfie
- **Login & Dashboard**: Update profile, manage privacy settings, view/respond to messages, create notes
- **Documents**: Upload PDF/JPEG, track expiry (auto-reminder 30 days before), re-upload flow
- **Privacy Controls**: Per-field visibility radio buttons (show/hide on map and list)
- **Message Inbox**: Red dot with unread count, contact status tracking (contacting/contacted/completed)

### Admin Panel

- **Agent Lifecycle**: Double-approval workflow, status management (pending/approved/rejected/banned/exited)
- **Employee Management**: Invite by email, assign granular permissions, pause/hibernate/enable
- **Content CMS**: Rich text editor for frontend pages (add/edit/delete)
- **Image Moderation**: Centralized image view, approve/disapprove, ban from OSM/list view
- **Video Verification Queue**: View agents waiting, schedule/accept calls, capture images during call, queue management with common-message broadcast
- **Messaging Oversight**: View all visitor messages, attendance status (red/yellow/green), transfer messages
- **Data Export**: CSV download of agent data with date-range filtering, full backup capability
- **Coin Management**: Add/remove coin networks, set pricing, configure wallet display
- **Settings**: Agent visibility controls (single/bulk/geographic), employee management, calendar/scheduling for verification calls

### Video Verification (WebRTC)

- 1-to-N: Admin team can join verification call
- Agent queuing with scheduled times
- Real-time video + audio + text chat during call
- Image capture and auto-storage in agent profile
- Employee/admin ID capture for audit trail
- VP8 video codec
- Self-hosted coturn TURN/STUN server

### Blockchain

- Real-time wallet balance query via EVM RPC (ethers.js/viem)
- Admin-set coin pricing display
- Multi-coin support (admin adds coin networks, agent adds wallet addresses per coin)
- Wallet address per coin or shared address display

## Constraints

- **No data deletion**: All data is soft-deleted with full audit trail (date/time of changes)
- **Security**: OWASP Top 10 compliance, mTLS between services, RBAC + ABAC
- **OTP Provider**: 2factor.in (pending approval) — system must be pluggable for alternatives
- **Deployment**: Single VPS, must be resource-efficient
- **Legal**: All code and data is exclusive property of Mr. Dias per legal disclaimer

## Success Criteria

- [ ] Visitors can search agents by location on map and list, view profiles with wallet balance
- [ ] Agents can register (individual + company), upload documents, and complete video verification
- [ ] Admin can manage full agent lifecycle with double-approval workflow
- [ ] Admin employees can be invited with granular permissions
- [ ] Real-time WebRTC video calls work for agent verification with image capture
- [ ] On-chain DAILY wallet balances display correctly on agent profiles
- [ ] CMS pages are manageable by admin with rich text editor
- [ ] Messaging system delivers visitor messages to agents and admin
- [ ] Online status indicators (green/orange/red) work in real-time
- [ ] Data export (CSV) works with date-range filtering
- [ ] Full audit trail — no data is permanently deleted
- [ ] Security passes OWASP baseline scan with mTLS, RBAC, encrypted storage
- [ ] Deployed and running on self-hosted VPS with SSL
