ID: ticket:20260511-trip-briefing-data-foundation
Type: Ticket
Status: closed
Created: 2026-05-11
Updated: 2026-05-12
Risk: medium - establishes the production app scaffold and server-side public API boundaries that later UI work depends on.
Priority: high - proves the credential-free GBIF and NOAA trip-briefing data path before showpiece UI work relies on it.

## Summary

Create the data and app foundation for the expedition-planner trip briefing. The closure claim is: the repository has a runnable typed web app with server-side GBIF and NOAA integrations, query validation, normalized analytics data, and documented local/build commands, without claiming final showpiece UI quality.

## Related Records

- `plan:20260511-bird-analytics-production-app` - parent strategy and sequencing.
- `spec:bird-analytics-mvp` - umbrella product identity.
- `spec:public-bird-weather-data` - GBIF/NOAA source and analytics contract.
- `spec:trip-briefing-experience` - default Sonoita Creek Preserve briefing context.
- `spec:launch-quality` - build/type/lint and quality evidence posture.
- `research:20260511-no-credential-bird-data` - public source findings and constraints.
- `ticket:20260511-credential-free-analytics-slice` - cancelled broad predecessor; provisional code may be reused if it fits this scope.
- `packet:20260512T063638Z-trip-briefing-data-foundation` - consumed Ralph implementation packet for this slice.
- `evidence:20260512-trip-briefing-data-foundation-validation` - install, lint, typecheck, build, default API, and invalid-query observations.
- `audit:20260512-trip-briefing-data-foundation` - fresh-context closure audit with no material findings.

## Scope

May change project scaffold, package manifests, TypeScript config, server API routes, data adapters, validation helpers, analytics helpers, and a minimal route or page needed to exercise the data path.

Must not implement final showpiece visual design, site comparison, target-species workflow, persistence, accounts, telemetry, paid services, or credentialed sources.

## Acceptance

ACC-001: The app can be installed and run locally with documented commands.

ACC-002: A server-side endpoint validates latitude, longitude, radius, date range, and result limit before querying upstream sources.

ACC-003: The endpoint retrieves GBIF bird occurrence data using `classKey=212` and coordinate/date constraints, then returns normalized records and analytics needed for a trip briefing.

ACC-004: The endpoint retrieves NOAA Weather.gov point/forecast context through server-side code with an identifying User-Agent and returns weather/daylight context or source-specific warnings.

ACC-005: The data response exposes source status, caveats, partial failures, and enough fields for the showpiece UI ticket to render the trip briefing without reading raw upstream payloads.

ACC-006: `npm run lint`, `npm run typecheck`, and `npm run build` pass, or any failure is recorded as a concrete blocker.

ACC-007: The default query/config is aligned to the operator-selected Sonoita Creek Preserve anchor in Arizona, with exact coordinates sourced or documented during implementation.

## Current State

Closed. The app now has a Next.js data foundation centered on the Sonoita Creek Preserve visitor-center anchor, server-side GBIF and NOAA integrations, query validation, normalized analytics, source statuses/caveats, documented commands, and a minimal exercise UI. Evidence `evidence:20260512-trip-briefing-data-foundation-validation` records install, lint, typecheck, build, default live API response, and invalid-query validation observations. Fresh-context audit `audit:20260512-trip-briefing-data-foundation` returned `clear` with no material findings within scope. The workspace path is not a Git repository, so source safety was tracked through file-scoped reads and Ralph packet write boundaries. Residual risks: browser polish, map/routing, launch readiness, source-normalization fixture tests, and npm vulnerability remediation remain outside this ticket.

## Journal

- 2026-05-11: Created after operator selected production polish plus showpiece launch quality and authorized splitting the original broad implementation ticket.
- 2026-05-11: Added default-anchor acceptance for Sonoita Creek Preserve after operator selection.
- 2026-05-11: Operator instructed implementation to continue using Loom Ralph packets, evidence, and audit. Marked active and compiled `packet:20260512T063638Z-trip-briefing-data-foundation` for bounded execution.
- 2026-05-12: `packet:20260512T063638Z-trip-briefing-data-foundation` completed the bounded implementation slice. Validation evidence is recorded in `evidence:20260512-trip-briefing-data-foundation-validation`; next move is code/evidence review or fresh-context audit before ticket closure.
- 2026-05-12: Fresh-context audit `audit:20260512-trip-briefing-data-foundation` returned `clear` with no material findings. Closed ticket with residual risks and deferred follow-up explicitly recorded.
