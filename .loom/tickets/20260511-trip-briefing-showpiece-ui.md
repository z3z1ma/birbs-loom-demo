ID: ticket:20260511-trip-briefing-showpiece-ui
Type: Ticket
Status: closed
Created: 2026-05-11
Updated: 2026-05-12
Risk: medium - implements high-ambition responsive UI and subjective visual quality that needs browser evidence.
Priority: high - delivers the operator-selected showpiece expedition-planner experience.
Depends On: ticket:20260511-trip-briefing-data-foundation, ticket:20260511-full-expedition-map-layers

## Summary

Implement the showpiece expedition-planner trip briefing UI on top of the normalized data foundation and full expedition map layer set. The closure claim is: the app presents one distinctive, production-polished trip briefing for a location/date window with likely species, seasonality, weather/daylight context, source caveats, and graceful states on desktop and mobile.

## Related Records

- `plan:20260511-bird-analytics-production-app` - parent strategy and sequencing.
- `spec:bird-analytics-mvp` - umbrella product identity.
- `spec:trip-briefing-experience` - expedition-planning trip briefing workflow.
- `spec:map-command-center` - map command center behavior consumed by the UI.
- `spec:launch-quality` - showpiece launch quality bar and browser evidence posture.
- `ticket:20260511-trip-briefing-data-foundation` - prerequisite normalized data path.
- `ticket:20260511-full-expedition-map-layers` - prerequisite full expedition map layer set.
- `evidence:20260512-full-expedition-map-layers-validation` - desktop/mobile browser observations for the Expedition Radar map layer set.
- `packet:20260512T155752Z-trip-briefing-showpiece-ui` - consumed Ralph implementation packet for the showpiece UI.
- `evidence:20260512-trip-briefing-showpiece-ui-validation` - command and browser evidence for the showpiece UI implementation.
- `audit:20260512-trip-briefing-showpiece-ui` - fresh-context closure audit with no material findings.

## Scope

May change the main app page, MapLibre/OpenFreeMap picker components, trip briefing components, client state, styles, copy, loading/empty/error/partial-failure states, and accessibility labels required for the first showpiece experience.

Must not add new public data sources, site comparison, target-species workflows, persistence, user accounts, telemetry, or deployment-specific configuration.

## Acceptance

ACC-001: The default experience reads as a map command center for expedition planning, not a generic analytics/admin dashboard.

ACC-002: The trip briefing clearly presents the user's map-selected location/date window, likely/top species, seasonality, NOAA weather/daylight context, source caveats, and recent records around a map-dominant command center.

ACC-003: The map-first picker uses MapLibre with OpenFreeMap public vector styles, visible required attribution, a configurable style URL, and a visible or documented no-SLA/discontinuation caveat.

ACC-004: The map-first picker supports click-to-select, drag-pin, optional browser geolocation, and coordinate field fallback/precision controls that remain synchronized with the selected briefing point.

ACC-005: Loading, invalid input, empty results, GBIF failure, NOAA failure, and partial-success states are visibly designed and actionable.

ACC-006: The layout is polished and usable at representative desktop and mobile widths.

ACC-007: Keyboard focus, semantic headings, labels, contrast, and table/chart text are acceptable for the in-scope UI.

ACC-008: Browser runtime evidence records screenshots or observations for desktop and mobile, plus console/network observations, before closure.

ACC-009: `npm run lint`, `npm run typecheck`, and `npm run build` pass, or any failure is recorded as a concrete blocker.

## Current State

Closed. `packet:20260512T155752Z-trip-briefing-showpiece-ui` implemented the final expedition-planner composition: map-dominant command center copy/layout, selected point/date briefing cards, top species/seasonality/weather/source panels, drag-pin selection, browser geolocation fallback handling, coordinate precision controls, visible partial/empty/invalid/source states, and responsive polish. Validation evidence is recorded in `evidence:20260512-trip-briefing-showpiece-ui-validation`: lint, typecheck, and build passed; parent verification reran those commands successfully; desktop/mobile browser observations and screenshots were captured. Fresh-context audit `audit:20260512-trip-briefing-showpiece-ui` returned `clear` with no material findings. Residual risks remain explicit: no live Arizona Valhalla route, OpenFreeMap no-SLA/glyph fallback warnings, successful geolocation blocked by document permissions policy in headless observation, upstream GBIF/NOAA failure and empty-result states not forced in browser, no formal screen-reader audit, and npm vulnerability remediation remains outside this ticket.

## Journal

- 2026-05-11: Created after operator selected production polish plus showpiece launch quality and authorized splitting the original broad implementation ticket.
- 2026-05-11: Updated scope for operator-selected MapLibre plus OpenFreeMap launch strategy.
- 2026-05-11: Added operator-selected hybrid point-selection controls.
- 2026-05-11: Added operator-selected map command center briefing structure.
- 2026-05-11: Added dependency on `ticket:20260511-full-expedition-map-layers` after operator selected full expedition map ambition.
- 2026-05-12: Updated current state after data foundation and full expedition map layer tickets closed. Next implementation should proceed through a showpiece UI packet and preserve residual risks from the closed map-layer ticket.
- 2026-05-12: Marked active and launched `packet:20260512T155752Z-trip-briefing-showpiece-ui` for bounded showpiece UI implementation and validation evidence.
- 2026-05-12: Implementation packet completed. Added showpiece expedition-planner composition, drag-pin/geolocation/coordinate precision controls, visible state polish, and recorded `evidence:20260512-trip-briefing-showpiece-ui-validation`; moved to review for fresh-context audit/acceptance rather than closing from implementation context.
- 2026-05-12: Fresh-context audit `audit:20260512-trip-briefing-showpiece-ui` returned `clear` with no material findings. Closed ticket with residual risks explicit.
