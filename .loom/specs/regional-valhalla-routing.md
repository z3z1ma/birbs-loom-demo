ID: spec:regional-valhalla-routing
Type: Spec
Status: active
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This spec owns self-hosted routing/trail behavior. The operator selected regional Valhalla scoped to Arizona for first launch to preserve no-credential production behavior while supporting routing/trails.

## Requirements

REQ-001: First-launch routing/trail context MUST use self-hosted regional Valhalla scoped to Arizona.

REQ-002: The app MUST NOT use hosted routing API keys, public demo routing services, or full-planet routing infrastructure without operator-approved scope change.

REQ-003: Routing/trail infrastructure MUST document OSM data source, build/update path, deployment requirements, storage/compute expectations, and operational risks.

REQ-004: The app MUST access Valhalla through a server-side integration boundary rather than exposing infrastructure details directly in UI code.

REQ-005: Routing/trail outputs used in the map MUST include caveats that they are planning context, not official navigation or safety guarantees.

## Scenarios

SCN-001: Given a selected Arizona point, when route/trail context is requested, then the server-side boundary returns Valhalla-derived route/trail context or a source-specific failure. Exercises REQ-001, REQ-004.

SCN-002: Given the selected point is outside Arizona, when route/trail context is requested, then the app explains the first-launch routing region limit. Exercises REQ-001, REQ-002, REQ-005.

SCN-003: Given Valhalla is unavailable, when the map command center renders, then bird/weather briefing remains available with routing/trail failure visible. Exercises REQ-004, REQ-005.

## Boundaries And Non-Goals

- No hosted routing API keys in first launch.
- No public demo routing service dependency in first launch.
- No global routing data unless separately approved.
- No safety-critical navigation claims.

## Evidence Plan

- Verify a local or deployed Valhalla route/trail response for the selected Arizona region, or record a concrete infrastructure blocker.
- Verify outside-region handling.
- Verify deployment docs describe data and operational requirements.

## Open Questions

- Exact Arizona OSM extract source and Valhalla build/deployment target are implementation decisions for the routing infrastructure ticket.

## Related Records

- `research:20260511-routing-trails-no-credential` - routing/trail strategy comparison.
- `spec:map-command-center` - consumes routing/trail context on the map.
