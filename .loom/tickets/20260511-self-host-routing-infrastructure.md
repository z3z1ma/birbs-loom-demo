ID: ticket:20260511-self-host-routing-infrastructure
Type: Ticket
Status: closed
Created: 2026-05-11
Updated: 2026-05-12
Risk: high - introduces routing engine infrastructure, OSM-derived routing data, deployment/runtime requirements, and operational scope that can be expensive if over-broadened.
Priority: high - required for the operator-selected full expedition map with routing/trails.

## Summary

Establish the self-hosted Arizona Valhalla routing/trail infrastructure strategy for the first-launch expedition map. The closure claim is: the project has a bounded Arizona Valhalla data scope, deployment approach, and an executable integration path that supports route/trail context without hosted API credentials or public demo routing services.

## Related Records

- `plan:20260511-bird-analytics-production-app` - parent strategy and sequencing.
- `spec:bird-analytics-mvp` - umbrella product identity.
- `spec:regional-valhalla-routing` - Arizona regional Valhalla routing contract.
- `spec:map-command-center` - downstream map layer consumer for routing/trail context.
- `research:20260511-routing-trails-no-credential` - source-backed routing/trail tradeoffs.
- `ticket:20260511-full-expedition-map-layers` - consumes the routing/trail infrastructure.
- `packet:20260512T065441Z-self-host-routing-infrastructure` - consumed Ralph source-driven implementation packet.
- `evidence:20260512-self-host-routing-infrastructure-validation` - source, command, route-boundary, and blocker observations.
- `audit:20260512-self-host-routing-infrastructure` - fresh-context closure audit with no material findings.

## Scope

May change infrastructure docs, routing service selection/config, local development commands, deployment assumptions, server integration code or stubs, and data acquisition/build scripts needed for the selected routing engine and geographic scope.

Must not add hosted routing API keys, public demo routing dependencies, paid services, unrelated geocoding, weather radar, or global routing data unless explicitly approved.

## Acceptance

ACC-001: Regional Valhalla is documented as the selected self-hosted routing engine with source-backed rationale and rejected alternatives recorded.

ACC-002: The first-launch geographic scope is Arizona and is bounded enough to build, host, and verify routing data without requiring a full planet deployment by default.

ACC-003: Local development and production deployment expectations are documented, including data build/update path, required compute/storage, and known operational risks.

ACC-004: The app has a server-side integration boundary or documented stub contract for requesting route/trail context from the self-hosted routing service.

ACC-005: Verification includes either a successful local route/trail response for the selected region or a recorded blocker explaining what infrastructure step remains.

## Current State

Closed. Regional Valhalla scoped to Arizona is documented as the selected self-host path, the app exposes a server-side `/api/routing` boundary with Arizona region checks and server-only `VALHALLA_URL`, and validation is recorded in `evidence:20260512-self-host-routing-infrastructure-validation`. Parent review removed a `VALHALLA_URL` echo from configured/source-error responses and reran lint, typecheck, build, and source-error boundary verification. Fresh-context audit `audit:20260512-self-host-routing-infrastructure` returned `clear` with no material findings. No Arizona Valhalla graph was built or queried; `ACC-005` is represented by the concrete blocker that graph build/deployment remains before final routing production readiness.

## Journal

- 2026-05-11: Created after operator selected self-host routing for the first-launch full expedition map.
- 2026-05-11: Operator selected regional Valhalla as the self-hosted routing path.
- 2026-05-11: Operator selected Arizona as the first Valhalla routing region.
- 2026-05-12: Marked active and compiled `packet:20260512T065441Z-self-host-routing-infrastructure` for source-driven routing infrastructure implementation.
- 2026-05-12: Added Arizona Valhalla routing docs, server-side `/api/routing` integration boundary, validation evidence, and moved ticket to review. Live Valhalla route remains blocked on graph build/deployment.
- 2026-05-12: Parent review removed configured Valhalla URL exposure from routing responses and refreshed evidence with passing lint/typecheck/build plus source-error boundary verification.
- 2026-05-12: Fresh-context audit `audit:20260512-self-host-routing-infrastructure` returned `clear` with no material findings. Closed ticket with the graph build/deployment blocker and residual risks explicit.
