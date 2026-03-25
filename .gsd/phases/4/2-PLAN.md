---
phase: 4
plan: 2
wave: 2
---

# Plan 4.2: Directory Interface & Interactive Map

## Objective
Implement the main `/directory` page containing the OpenStreetMap Leaflet integration and a synchronized searchable list of approved agents.

## Context
- .gsd/SPEC.md
- packages/frontend/src/app/directory/page.tsx

## Tasks

<task type="auto">
  <name>Agent List & Filter Form</name>
  <files>packages/frontend/src/app/directory/page.tsx, packages/frontend/src/components/Directory/FilterSidebar.tsx, packages/frontend/src/components/Directory/AgentCard.tsx</files>
  <action>
    - Build `FilterSidebar` component containing inputs for country, state, city, and area.
    - Build `AgentCard` to display avatar, name (if public), location, and DAILY balance (mocked or pre-wired).
    - Fetch active, approved agents from the backend `GET /api/public/agents` endpoint (requires creating that public endpoint natively if it doesn't exist, see Backend).
  </action>
  <verify>List renders agent data mockups correctly without crashing.</verify>
  <done>Visitor can search and view agents in a list feed.</done>
</task>

<task type="auto">
  <name>Leaflet OSM Map Integration</name>
  <files>packages/frontend/src/components/Map/MapClient.tsx, packages/frontend/src/components/Map/MarkerPopup.tsx</files>
  <action>
    - Install `react-leaflet`, `leaflet`, and their types.
    - Build `MapClient` as a `'use client'` component to render OpenStreetMap tiles.
    - Hydrate map with agent coordinates (Latitude, Longitude).
    - Create `MarkerPopup` components to appear when an agent pin is clicked.
    - Handle responsive rendering (hide map on narrow mobile unless toggled).
  </action>
  <verify>Map mounts client-side cleanly without exact SSR mismatch errors.</verify>
  <done>Geographic agent search visualization is active.</done>
</task>

## Success Criteria
- [ ] Map renders OSM tiles efficiently without CORS errors.
- [ ] Agent data flows securely from the backend to populate pins and cards.
