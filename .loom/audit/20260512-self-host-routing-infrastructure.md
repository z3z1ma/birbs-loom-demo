ID: audit:20260512-self-host-routing-infrastructure
Type: Audit
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12
Audited: 2026-05-12 07:10 UTC
Target: ticket:20260511-self-host-routing-infrastructure

## Summary

Fresh-context audit reviewed the self-hosted routing infrastructure ticket, evidence, implementation packet, routing docs, and `/api/routing` source. The auditor found no material findings and returned a `clear` verdict, with the explicit limit that no live Arizona Valhalla graph, route, or status response has been verified.

## Target

The audit targeted `ticket:20260511-self-host-routing-infrastructure` after `packet:20260512T065441Z-self-host-routing-infrastructure` added Arizona Valhalla documentation and a server-side routing boundary, and after `evidence:20260512-self-host-routing-infrastructure-validation` recorded source, command, and route-boundary observations.

## Audit Scope And Lenses

Scope covered `ACC-001` through `ACC-005`, source-backed routing rationale, Arizona scope, app/server interface contract, evidence sufficiency, scope adherence, dependency/tooling, security/trust boundary, and Loom surface boundaries.

Out of scope: live Arizona Valhalla graph build, live Valhalla `/route` and `/status` responses, production host sizing, storage, update cadence, final map UI, and map-layer consumption.

## Context And Evidence Reviewed

- Ralph audit packet: `.loom/packets/ralph/20260512T070802Z-audit-self-host-routing-infrastructure.md` - bounded fresh-context review contract and returned auditor output.
- `ticket:20260511-self-host-routing-infrastructure` - target scope, acceptance, and closure claim.
- `evidence:20260512-self-host-routing-infrastructure-validation` - source observations, lint/typecheck/build, routing boundary observations, and recorded graph-build blocker.
- `packet:20260512T065441Z-self-host-routing-infrastructure` - implementation handoff and worker output.
- `docs/arizona-valhalla-routing.md`, `app/api/routing/route.ts`, and `lib/routing.ts` - documentation and source implementation under review.
- Plan, focused routing/map specs, and routing research - intended behavior and constraints.

## Findings

None - no material findings within audited scope.

## Verdict

`clear`. The auditor judged that `ACC-001` through `ACC-004` are supported by the selected Arizona self-hosted Valhalla documentation, rejected alternatives, bounded data/deployment path, and server-side `/api/routing` boundary. `ACC-005` is honestly satisfied by the recorded infrastructure blocker because the ticket and evidence explicitly avoid claiming a successful live Valhalla route or final routing production readiness.

The boundary keeps the configured Valhalla URL server-side in observed response shapes and does not introduce public demo routing, hosted routing keys, paid services, global routing data, geocoding, or final map UI.

## Required Follow-up

None before this ticket's closure beyond preserving the limit that no Arizona Valhalla graph was built, hosted, or queried.

## Residual Risk

- Live Arizona Valhalla `/route` and `/status` behavior remain unverified.
- Graph build commands, production host sizing, storage, and update cadence remain unexecuted.
- Map-layer consumption of the routing response remains unverified.
- Arizona region enforcement is a coarse bounding box, not a polygon clip.

## Related Records

- `ticket:20260511-self-host-routing-infrastructure` - consuming ticket and closure owner.
- `evidence:20260512-self-host-routing-infrastructure-validation` - validation observation supporting the closure claim and blocker.
- `packet:20260512T065441Z-self-host-routing-infrastructure` - implementation packet.
- `packet:20260512T070802Z-audit-self-host-routing-infrastructure` - fresh-context audit packet.
