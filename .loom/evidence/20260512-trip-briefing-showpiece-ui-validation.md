ID: evidence:20260512-trip-briefing-showpiece-ui-validation
Type: Evidence Dossier
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12 16:20 UTC
Observed: 2026-05-12 16:03-16:15 UTC
Supports: ticket:20260511-trip-briefing-showpiece-ui

## Summary

Validation evidence for the showpiece expedition-planner UI implementation. The app lints, typechecks, builds, and renders the map command center composition in desktop and mobile headless Chrome observations against a production server.

## Commands Observed

`npm run lint`

Result: passed. A first run emitted a hook dependency warning in `components/dashboard.tsx`; the implementation was adjusted and the rerun passed with no warnings.

`npm run typecheck`

Result: passed.

`npm run build`

Result: passed with Next.js 16.2.6. Routes observed: `/` static, `/_not-found` static, `/api/analytics` dynamic, `/api/routing` dynamic.

Parent verification after worker return:

`npm run lint && npm run typecheck && npm run build`

Result: passed at 2026-05-12 16:20 UTC. Next.js 16.2.6 production build again completed with `/`, `/_not-found`, `/api/analytics`, and `/api/routing` routes.

## Browser Runtime Observation

Started the built app with `PORT=3011 npm run start` and observed `http://localhost:3011` in headless Google Chrome through `playwright-core`.

Artifacts:

- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/desktop-showpiece.png`
- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/mobile-showpiece.png`
- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/browser-observations.json`
- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/interaction-probe-scrolled.png`
- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/interaction-probe-scrolled.json`
- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/server.log`

Desktop viewport `1440x1100` observation summary:

- Hero copy read `Stage one field outing from the map.`
- MapLibre canvas was present.
- Legend entries were present for selected expedition point, analyzed radius and boundary, GBIF occurrence cluster, top-species occurrence, recent loaded occurrence, and NOAA daylight/weather cue.
- Source posture section was present.
- `/api/analytics` returned HTTP 200.
- `/api/routing` returned HTTP 503 and the UI showed `Route-unconfigured planning state`, matching the known no-live-Valhalla boundary.
- OpenFreeMap style, sprite, planet metadata, vector tile, and Noto font requests returned HTTP 200. The known OpenFreeMap `Open Sans Regular,Arial Unicode MS Regular/0-255.pbf` font fallback returned HTTP 404 with local glyph fallback warnings.
- Browser geolocation was blocked by the document permissions policy in this headless production observation; the UI reported the failure and preserved map/coordinate fallback controls.

Mobile viewport `390x844` observation summary:

- MapLibre canvas was present.
- The same selected point, route-unconfigured state, source posture, and legend entries were visible.
- `/api/analytics` returned HTTP 200.
- `/api/routing` returned HTTP 503 with the explicit unconfigured Valhalla state visible in the UI.
- OpenFreeMap style and tile requests returned HTTP 200, with the same OpenFreeMap font fallback 404/warnings observed.
- Browser geolocation was blocked by document permissions policy and surfaced as a visible fallback status.

Interaction probe summary:

- Initial coordinate fields were `31.5280, -110.7754`.
- After a scrolled map click, coordinate fields changed to `31.6832, -111.4190`.
- After dragging the map marker, coordinate fields changed to `31.6624, -111.3086`.
- Coordinate precision control changed field formatting from four to five decimals in the desktop/mobile observation.
- Browser geolocation failure path was visible/actionable in both desktop and mobile observations.

## Acceptance Coverage

- ACC-001: Supported. UI copy and composition now present the product as an expedition-planner map command center rather than a generic dashboard.
- ACC-002: Supported. Browser observations and implementation show selected point/date window, top occurrence species, seasonality, NOAA context, source posture, recent records, and caveats around the map-dominant command center.
- ACC-003: Supported. MapLibre/OpenFreeMap strategy remains in place with visible attribution/caveats and configurable `NEXT_PUBLIC_OPENFREEMAP_STYLE_URL`; OpenFreeMap no-SLA risk remains visible.
- ACC-004: Supported. Click-to-select and drag-pin synchronization were observed. Coordinate precision controls were observed. Geolocation failure handling was observed; successful geolocation was not verified because the document permissions policy blocked it in headless Chrome.
- ACC-005: Partially supported. Loading, client invalid-input validation, empty-result, partial source, GBIF/NOAA source status, geolocation failure, and routing-unconfigured states are implemented as visible UI states. Only the default successful API run, route-unconfigured state, and geolocation-blocked state were browser-observed in this packet; upstream GBIF/NOAA failure and empty-result states were source-inspected but not forced.
- ACC-006: Supported by desktop and mobile browser screenshots/observations.
- ACC-007: Supported with semantic headings, labels, focus styling, status text, and readable responsive table/chart text. No formal screen-reader audit was run.
- ACC-008: Supported. Desktop/mobile screenshots plus console/network observations were recorded.
- ACC-009: Supported. `npm run lint`, `npm run typecheck`, and `npm run build` passed.

## Not Verified

- Successful browser geolocation was not verified because geolocation was blocked by the document permissions policy in the headless production observation. Failure handling was verified.
- No live Arizona Valhalla route was queried because `VALHALLA_URL` is not configured and no Arizona Valhalla graph exists in this workspace.
- No formal accessibility tree or screen-reader audit was run.
- GBIF upstream failure, NOAA upstream failure, and empty GBIF result states were not forced in browser runtime; implementation/source inspection indicates visible handling through source status panels, warnings, empty-state banner, and null-data copy.
- No manual visual acceptance by the operator or fresh-context audit has accepted the implementation.

## Residual Risks

- OpenFreeMap remains an external public no-SLA dependency. The style URL is configurable through `NEXT_PUBLIC_OPENFREEMAP_STYLE_URL`.
- OpenFreeMap font fallback 404/warnings were observed for one glyph range, but the map canvas and layer UI rendered in both viewports.
- Live Arizona Valhalla route verification remains unperformed.
- npm vulnerability remediation remains outside this ticket.
