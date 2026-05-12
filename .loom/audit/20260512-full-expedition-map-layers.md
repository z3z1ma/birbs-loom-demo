ID: audit:20260512-full-expedition-map-layers
Type: Audit
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12
Audited: 2026-05-12 15:29 UTC
Target: ticket:20260511-full-expedition-map-layers

## Summary

Fresh-context audit reviewed the Expedition Radar map-layer implementation, browser evidence, source files, and linked records. The auditor found no material findings and returned a `clear` verdict for the bounded map-layer closure claim.

## Target

The audit targeted `ticket:20260511-full-expedition-map-layers` after `packet:20260512T145001Z-full-expedition-map-layers` implemented MapLibre/OpenFreeMap layers and `evidence:20260512-full-expedition-map-layers-validation` recorded lint, typecheck, build, desktop browser, mobile browser, network, and screenshot observations.

## Audit Scope And Lenses

Scope covered `ACC-001` through `ACC-007`, browser evidence sufficiency, frontend implementation shape, accessibility posture, MapLibre/OpenFreeMap source constraints, route-unconfigured state, source/caveat honesty, dependency/tooling additions, and scope boundaries.

Out of scope: final showpiece UI, operator visual acceptance, formal screen-reader/accessibility-tree audit, live Arizona Valhalla route output, production deployment readiness, and npm vulnerability remediation.

## Context And Evidence Reviewed

- Ralph audit packet: `.loom/packets/ralph/20260512T152708Z-audit-full-expedition-map-layers.md` - bounded fresh-context review contract and returned auditor output.
- `ticket:20260511-full-expedition-map-layers` - target scope, acceptance, and closure claim.
- `evidence:20260512-full-expedition-map-layers-validation` - command and browser observations.
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/browser-observations.json`, `desktop-map.png`, and `mobile-map.png` - runtime evidence artifacts.
- `packet:20260512T145001Z-full-expedition-map-layers` - implementation handoff and worker output.
- Map, public data, routing, trip briefing, and launch quality specs plus map-source research - intended behavior and source constraints.
- `components/expedition-map.tsx`, `components/dashboard.tsx`, `app/globals.css`, `app/layout.tsx`, `lib/analytics.ts`, `lib/types.ts`, `lib/routing.ts`, and `package.json` - source implementation under review.

## Findings

None - no material findings within audited scope.

## Verdict

`clear`. The auditor judged that the current source and recorded evidence support `ACC-001` through `ACC-007` for the bounded map-layer ticket. The implementation renders the selected point, analyzed radius/boundary, clustered GBIF occurrence evidence, top-species/recency styling, NOAA daylight/weather cue, and route-unconfigured planning state while preserving visible caveats.

The implementation stayed out of final showpiece UI, turn-by-turn/trail guidance, live radar, paid or credentialed map services, geocoding, accounts, persistence, telemetry, and live Valhalla claims. The OpenFreeMap style URL is configurable and caveated as no-SLA. Observed OpenFreeMap glyph fallback warnings do not materially undermine this ticket because browser evidence shows the map and layer UI rendered in both desktop and mobile viewports.

## Required Follow-up

None before this ticket's closure beyond ticket-owned closure update.

## Residual Risk

- No formal accessibility tree or screen-reader audit was performed; closure relies on responsive desktop/mobile evidence plus labeled coordinate fields as keyboard-accessible fallback controls.
- Live Arizona Valhalla routing remains unverified because `VALHALLA_URL` and an Arizona graph are absent.
- OpenFreeMap remains an external public no-SLA dependency, and observed font fallback 404/warnings may still need later hardening if they affect visual polish.
- Existing npm moderate vulnerabilities were not remediated in this ticket.

## Related Records

- `ticket:20260511-full-expedition-map-layers` - consuming ticket and closure owner.
- `evidence:20260512-full-expedition-map-layers-validation` - validation and browser evidence.
- `packet:20260512T145001Z-full-expedition-map-layers` - implementation packet.
- `packet:20260512T152708Z-audit-full-expedition-map-layers` - fresh-context audit packet.
