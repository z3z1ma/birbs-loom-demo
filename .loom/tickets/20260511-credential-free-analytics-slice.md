ID: ticket:20260511-credential-free-analytics-slice
Type: Ticket
Status: cancelled
Created: 2026-05-11
Updated: 2026-05-11
Risk: medium - creates the initial app architecture and integrates public external APIs behind server boundaries.
Priority: high - proves the core product and source assumptions before deeper analytics work.
Superseded By: ticket:20260511-trip-briefing-data-foundation, ticket:20260511-trip-briefing-showpiece-ui

## Summary

Build the first runnable vertical slice of the field intelligence bird analytics application using the expedition planner design direction. The closure claim is: the repository contains a production-oriented web app that can run a default no-credential bird analytics query using GBIF for occurrences and NOAA Weather.gov for environmental context, then render one coherent trip briefing for a birder planning around place/time, weather windows, likely species, daylight timing, and source caveats.

## Related Records

- `plan:20260511-bird-analytics-production-app` - sequencing and plan-level route.
- `spec:bird-analytics-mvp` - intended behavior and scenarios for the MVP.
- `research:20260511-no-credential-bird-data` - source selection and source constraints.

## Scope

May change:

- Project scaffolding, package manifests, TypeScript configuration, app source, styles, and docs required for the first runnable web app.
- Server-side API routes or server functions for GBIF and NOAA access.
- Normalization and analytics helpers needed by the dashboard.

Must not change:

- Add credentialed data sources, user accounts, persistence, telemetry, or paid services.
- Claim occurrence counts are population abundance.
- Add broad features that belong to later tickets, such as exports, private lists, or advanced trend modeling.
- Add site comparison or target-species workflows in this first slice.

Assumptions:

- The app may use a Node-compatible production framework so server-side requests can set NOAA User-Agent headers.
- The first UI can use direct latitude/longitude input instead of geocoding.

## Acceptance

ACC-001: A user can run the app locally with documented commands and see a polished trip briefing for a default location without providing credentials.

ACC-002: The app queries GBIF for Aves occurrence data through a server-side boundary that validates coordinates, radius, date range, and result size before calling upstream APIs.

ACC-003: The app queries NOAA Weather.gov through server-side code that includes an identifying User-Agent and exposes current location/weather context or a source-specific warning.

ACC-004: The trip briefing displays total records, species richness, likely/top species, monthly distribution, NOAA weather and daylight context, basis/source mix when available, recent observations, source caveats, and partial-failure states.

ACC-005: Invalid query input is rejected with actionable user-facing errors and without upstream calls where practical.

ACC-006: Verification includes install/build or equivalent production checks, and the ticket records what was and was not verified.

## Current State

Cancelled because this ticket bundled too much implementation and skipped operator design shaping. The operator has since selected the field intelligence product direction, expedition planner design direction, trip briefing first slice, and production polish plus showpiece quality bar. Current scaffold artifacts are provisional and may be reused by successor tickets, but this ticket should not be closed.

## Journal

- 2026-05-11: Created ticket and set status to active for the first vertical slice.
- 2026-05-11: Paused implementation and set status to blocked after operator feedback that Loom design shaping must involve them before implementation proceeds. Current code is provisional and not an approved product direction.
- 2026-05-11: Operator selected field intelligence as the MVP direction; still blocked pending visual/UX and first-slice shaping.
- 2026-05-11: Operator selected expedition planner as the visual/UX direction; still blocked pending first-slice scope and quality bar.
- 2026-05-11: Operator selected trip briefing as the first-slice outcome; still blocked pending quality bar.
- 2026-05-11: Operator selected production polish plus showpiece launch quality bar and allowed breaking the work up. Cancelled this overbroad ticket and superseded it with narrower data-foundation and showpiece-UI tickets.
