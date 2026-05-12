ID: packet:20260512T145001Z-full-expedition-map-layers
Type: Packet
Status: consumed
Created: 2026-05-12 14:50 UTC
Updated: 2026-05-12 15:23 UTC
Target: ticket:20260511-full-expedition-map-layers
Packet Kind: Ralph
Mode: execution
Context Style: hybrid
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - adds browser map runtime, external map style dependency, and user-facing visual layers.
Verification Posture: observation-first
Change Class: frontend map-layer implementation

## Mission

Implement the bounded full expedition map layer set for `ticket:20260511-full-expedition-map-layers` using the operator-selected `Expedition Radar` visual direction. The result should be a map-first command center with selected point/radius, GBIF observation points or clusters, top-species/recency highlighting, weather/daylight cues, route-like planning state from the server-side routing boundary, legends, and caveats.

Do not implement final showpiece UI polish beyond what this ticket needs, turn-by-turn routing, trail networks, live radar tiles, paid services, credentialed sources, offline maps, geocoding, accounts, persistence, or telemetry.

## Context To Trust

Read these live references before changing source files:

- `.loom/tickets/20260511-full-expedition-map-layers.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/map-command-center.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/regional-valhalla-routing.md`
- `.loom/specs/trip-briefing-experience.md`
- `.loom/specs/launch-quality.md`
- `.loom/research/20260511-map-first-no-credential.md`
- `.loom/evidence/20260512-trip-briefing-data-foundation-validation.md`
- `.loom/evidence/20260512-self-host-routing-infrastructure-validation.md`
- `.loom/knowledge/operator-preference-design-involvement.md`

Source facts gathered before packet compilation:

- MapLibre GL JS docs describe it as a TypeScript/WebGL browser map renderer controlled by style documents. npm usage requires `npm install maplibre-gl` and importing `maplibre-gl/dist/maplibre-gl.css`: https://maplibre.org/maplibre-gl-js/docs/
- OpenFreeMap Quick Start gives the public MapLibre style URL `https://tiles.openfreemap.org/styles/liberty`: https://openfreemap.org/quick_start/
- OpenFreeMap homepage says the public instance has no registration, no API keys, no cookies, no map-view/request limits, commercial usage allowed, required attribution, and no SLA/support guarantee: https://openfreemap.org/
- Current data foundation exposes normalized GBIF records and NOAA context through `/api/analytics`.
- Current routing foundation exposes `/api/routing`; no live Arizona Valhalla graph exists, so map UI should show an explicit route-unconfigured/planning-only state.

## Read Scope

The worker may read:

- All repository files needed to understand the current Next.js app, CSS, data modules, routing boundary, and Loom graph.
- Official MapLibre/OpenFreeMap docs needed to verify current install/style/CSS usage.

## Write Scope

The worker may change only:

- `package.json` and `package-lock.json` if adding MapLibre or necessary test/runtime packages.
- `app/**`, `components/**`, and `lib/**` files needed for this map-layer slice.
- `README.md` only if documenting map environment variables or local commands.
- `.loom/tickets/20260511-full-expedition-map-layers.md`.
- `.loom/evidence/**` records/artifacts needed for validation/browser observations.
- This packet file's `Status`, `Updated`, and `## Worker Output` sections.

Do not edit specs, plan, research, constitution, knowledge, unrelated tickets, routing infrastructure docs unless a broken link blocks this slice, or files outside this workspace.

## Acceptance Focus

Check the ticket acceptance criteria directly:

- `ACC-001`: map renders selected trip point, search radius, and analyzed-area boundary.
- `ACC-002`: map renders GBIF observation points or clusters from loaded records with legend and uncertainty caveats.
- `ACC-003`: map includes top-species or recency highlighting without abundance claims.
- `ACC-004`: map includes weather/daylight visual cues from NOAA/daylight context without live radar or historical-weather claims.
- `ACC-005`: map includes route-like planning cues or explicit route-unconfigured state without turn-by-turn routing or trail guidance.
- `ACC-006`: layer set is responsive/usable on desktop and mobile, with keyboard-accessible controls or documented accessibility limitations.
- `ACC-007`: browser runtime evidence records representative map layer behavior before closure.

## Implementation Guidance

Prefer a minimal but real MapLibre integration:

- Add MapLibre GL JS and CSS using the documented npm pattern.
- Use OpenFreeMap style URL default `https://tiles.openfreemap.org/styles/liberty`, but keep it configurable via a public environment variable such as `NEXT_PUBLIC_OPENFREEMAP_STYLE_URL`.
- Preserve visible attribution/caveats for OpenFreeMap/OpenStreetMap/GBIF/NOAA/Valhalla planning limits.
- Render observations from loaded GBIF data as GeoJSON; use clustering or a bounded point layer if clustering is too broad for this slice.
- Add selected point and approximate radius/area visualization.
- Keep coordinate form fields as the accessible fallback controls; do not implement full map click/drag/geolocation unless it stays inside the packet.
- Make failures honest: if MapLibre or OpenFreeMap fails, show a fallback panel that still names selected coordinates and route/data caveats.

## Verification Expectations

Use observation-first verification:

- Run `npm install` if dependencies changed.
- Run `npm run lint`.
- Run `npm run typecheck`.
- Run `npm run build`.
- Start the app and gather browser runtime observations for desktop and mobile if a browser tool is available. Record visual state, console errors, network status for `/api/analytics`, `/api/routing`, and OpenFreeMap/MapLibre requests when possible.
- If a browser runtime tool is unavailable, record that as a concrete blocker and do not close the ticket.
- Preserve observations in `.loom/evidence/`.

## Stop Conditions

Stop and return `blocked` or `escalate` if:

- MapLibre/OpenFreeMap docs or package behavior contradict the selected approach.
- The work requires paid/credentialed services, OSMF public raster tiles as primary launch dependency, public demo routing, geocoding, live radar, or global routing data.
- Browser evidence cannot be gathered and no acceptable alternate evidence can satisfy `ACC-007`.
- Visual encoding needs another operator decision beyond `Expedition Radar`.
- Implementation pressure would merge final showpiece UI work into this map-layer ticket.

## Worker Output

Fill this before returning and set `Status: consumed` if output is recorded.

- Outcome: completed within packet scope; implemented the Expedition Radar map layer set and left the ticket in review for audit/acceptance instead of closing it from implementation context.
- Files changed: `package.json`, `package-lock.json`, `app/layout.tsx`, `app/globals.css`, `components/dashboard.tsx`, `components/expedition-map.tsx`, `lib/analytics.ts`, `lib/types.ts`.
- Records changed: `.loom/tickets/20260511-full-expedition-map-layers.md`, `.loom/evidence/20260512-full-expedition-map-layers-validation.md`, `.loom/evidence/artifacts/20260512-full-expedition-map-layers/*`, this packet.
- Evidence or validation output: `npm install maplibre-gl` passed; `npm install --save-dev playwright-core` passed; `npm run lint` passed; `npm run typecheck` passed; `npm run build` passed; headless Chrome desktop `1440x1000` and mobile `390x844` observations recorded MapLibre canvas, 180 mapped GBIF observations, radius/selected point/daylight legend state, `/api/analytics` HTTP 200, `/api/routing` HTTP 503 with visible route-unconfigured state, and OpenFreeMap style/tile requests.
- Not verified: live Arizona Valhalla route output, formal accessibility tree or screen-reader audit, operator visual acceptance, and fresh-context audit.
- Blockers, risks, or assumptions: `VALHALLA_URL` is still unconfigured and no Arizona Valhalla graph exists; OpenFreeMap remains a no-SLA dependency; OpenFreeMap emitted font fallback 404/warnings while the map still rendered; npm still reports 2 moderate vulnerabilities not remediated in this scope.
- Recommended next move: run fresh-context audit/code review over the implementation, evidence, and ticket before closing `ticket:20260511-full-expedition-map-layers` or handing off to showpiece UI.
