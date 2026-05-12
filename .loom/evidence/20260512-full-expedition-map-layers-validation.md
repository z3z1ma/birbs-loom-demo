ID: evidence:20260512-full-expedition-map-layers-validation
Type: Evidence Dossier
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12 15:23 UTC
Observed: 2026-05-12 15:18-15:23 UTC
Supports: ticket:20260511-full-expedition-map-layers

## Summary

Validation evidence for the full expedition map layer implementation. The app installs MapLibre GL JS, lints, typechecks, builds, and renders the Expedition Radar map layer set in desktop and mobile headless Chrome observations.

## Commands Observed

`npm install maplibre-gl`

Result: passed. npm added 26 packages and reported the pre-existing 2 moderate severity vulnerabilities; no audit remediation was run because `npm audit fix --force` can introduce unrelated breaking changes.

`npm install --save-dev playwright-core`

Result: passed. Added the headless browser driver used for runtime evidence with the locally installed Google Chrome application.

`npm run lint`

Result: passed after fixing a React Compiler lint issue around synchronous state updates inside an effect.

`npm run typecheck`

Result: passed.

`npm run build`

Result: passed with Next.js 16.2.6. Routes observed: `/` static, `/_not-found` static, `/api/analytics` dynamic, `/api/routing` dynamic.

## Browser Runtime Observation

Started the built app with `PORT=3010 npm run start` and observed `http://localhost:3010` in headless Google Chrome through `playwright-core`.

Artifacts:

- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/desktop-map.png`
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/mobile-map.png`
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/browser-observations.json`
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/server.log`

Desktop viewport `1440x1000` observation summary:

- MapLibre canvas was present.
- No map fallback panel was shown.
- The status chips showed selected point `31.5280, -110.7754`, `25 km radius`, `180 mapped` observations, and `13.7 hrs` daylight.
- Legend entries were present for selected expedition point, analyzed radius and boundary, GBIF occurrence cluster, top-species occurrence, recent loaded occurrence, and NOAA daylight/weather cue.
- `/api/analytics` returned HTTP 200.
- `/api/routing` returned HTTP 503 with body status represented in UI as `Route-unconfigured planning state`, matching the known no-live-Valhalla-graph boundary.
- OpenFreeMap style, sprite, planet metadata, vector tile, and font requests returned HTTP 200 except for an OpenFreeMap style font fallback request returning HTTP 404 for `Open Sans Regular,Arial Unicode MS Regular/0-255.pbf`; MapLibre logged local glyph fallback warnings and the map still rendered.

Mobile viewport `390x844` observation summary:

- MapLibre canvas was present.
- No map fallback panel was shown.
- The same selected point, radius, mapped observation count, daylight cue, route-unconfigured state, and legend entries were present.
- `/api/analytics` returned HTTP 200.
- `/api/routing` returned HTTP 503 with the explicit unconfigured Valhalla state visible in the UI.
- OpenFreeMap style and tile requests returned HTTP 200, with the same OpenFreeMap font fallback 404/warnings observed.

## Acceptance Coverage

- ACC-001: Supported. Browser observations show selected point and `25 km radius`; implementation adds a MapLibre selected point layer and analyzed-area radius fill/outline.
- ACC-002: Supported. Browser observations show `180 mapped` GBIF records and legend/caveats. Implementation uses clustered MapLibre GeoJSON layers.
- ACC-003: Supported. Implementation marks top-three species and recent records with distinct point styling and caveats against abundance claims.
- ACC-004: Supported. Browser observations show `13.7 hrs` daylight and a NOAA daylight/weather cue; implementation does not claim live radar or historical weather correlation.
- ACC-005: Supported as route-unconfigured planning state. Browser observations show `/api/routing` 503 and visible `Route-unconfigured planning state`; no turn-by-turn or trail guidance was added.
- ACC-006: Partially supported. Desktop and mobile browser observations show the layer set renders. Coordinate fields remain the keyboard-accessible fallback controls. Pointer map click selection exists, but detailed keyboard navigation and screen-reader traversal were not separately audited.
- ACC-007: Supported. Browser runtime observations and screenshots were recorded.

## Not Verified

- No live Arizona Valhalla route was queried because `VALHALLA_URL` is not configured and no Arizona Valhalla graph exists in this workspace.
- No formal accessibility tree or screen-reader audit was run.
- No manual visual review by the operator or fresh-context audit has accepted the implementation.

## Residual Risks

- OpenFreeMap remains an external public no-SLA dependency. The style URL is configurable through `NEXT_PUBLIC_OPENFREEMAP_STYLE_URL`.
- OpenFreeMap font fallback 404/warnings were observed for one glyph range, but the map canvas and layer UI rendered in both viewports.
- npm still reports 2 moderate severity vulnerabilities; remediation was not attempted in this ticket.
