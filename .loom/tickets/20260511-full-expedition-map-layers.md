ID: ticket:20260511-full-expedition-map-layers
Type: Ticket
Status: closed
Created: 2026-05-11
Updated: 2026-05-12
Risk: medium - adds complex map visualization behavior and must avoid unbounded GIS, routing, weather-radar, or paid-service scope creep.
Priority: high - implements the operator-selected full expedition map ambition before final showpiece UI integration.
Depends On: ticket:20260511-trip-briefing-data-foundation, ticket:20260511-self-host-routing-infrastructure

## Summary

Implement the bounded full expedition map layer set for the trip briefing. The closure claim is: the map command center can render the selected trip point with planning-relevant bird, weather/daylight, and route-like cues using the no-credential OpenFreeMap/MapLibre strategy and normalized trip-briefing data.

## Related Records

- `plan:20260511-bird-analytics-production-app` - parent strategy and sequencing.
- `spec:bird-analytics-mvp` - umbrella product identity.
- `spec:map-command-center` - map-first picker, OpenFreeMap strategy, and full expedition map layer contract.
- `spec:public-bird-weather-data` - GBIF occurrence source semantics for map layers.
- `spec:regional-valhalla-routing` - self-hosted Arizona Valhalla source for route/trail context.
- `ticket:20260511-trip-briefing-data-foundation` - prerequisite data path.
- `ticket:20260511-self-host-routing-infrastructure` - prerequisite routing/trail service strategy and integration boundary.
- `evidence:20260512-trip-briefing-data-foundation-validation` - normalized GBIF/NOAA API behavior available to map layers.
- `evidence:20260512-self-host-routing-infrastructure-validation` - `/api/routing` boundary behavior and live-Valhalla blocker.
- `ticket:20260511-trip-briefing-showpiece-ui` - consumes the map layer set in the final showpiece experience.
- `packet:20260512T145001Z-full-expedition-map-layers` - consumed Ralph UI implementation packet.
- `evidence:20260512-full-expedition-map-layers-validation` - validation and browser runtime observations for this implementation.
- `audit:20260512-full-expedition-map-layers` - fresh-context closure audit with no material findings.

## Scope

May change map components, map layer rendering, normalized map-ready data shapes, legend/caveat UI for layers, and lightweight planning cue calculations based on already available GBIF/NOAA/daylight data.

Must not add turn-by-turn routing, trail networks, live radar tiles, paid services, credentialed sources, offline maps, or a new geocoding dependency unless the operator explicitly revises scope.

## Acceptance

ACC-001: The map renders the selected trip point, search radius, and a clear visual boundary for the analyzed area.

ACC-002: The map renders GBIF observation points or clusters from loaded records with a legend that communicates source and uncertainty caveats.

ACC-003: The map includes top-species or recency highlighting that helps planning without implying population abundance.

ACC-004: The map includes weather/daylight visual cues derived from NOAA/daylight context without claiming live radar or historical weather correlation.

ACC-005: The map includes route-like planning cues, such as recommended start window or field-window markers, without turn-by-turn routing or trail guidance.

ACC-006: The layer set is responsive and usable on desktop and mobile, with keyboard-accessible controls or documented accessibility limitations for map interactions.

ACC-007: Browser runtime evidence records representative map layer behavior before closure.

## Current State

Closed. `packet:20260512T145001Z-full-expedition-map-layers` implemented the Expedition Radar map layer set with MapLibre/OpenFreeMap, selected point/radius layers, clustered GBIF occurrence layers, top-species/recent occurrence highlighting, NOAA daylight/weather cues, and explicit `/api/routing` route-unconfigured planning state. Validation evidence is recorded in `evidence:20260512-full-expedition-map-layers-validation`, including desktop and mobile browser observations. Fresh-context audit `audit:20260512-full-expedition-map-layers` returned `clear` with no material findings. Residual risks: no formal accessibility-tree/screen-reader audit, no live Arizona Valhalla route, OpenFreeMap no-SLA/glyph warnings, and npm vulnerability remediation remain outside this ticket.

## Journal

- 2026-05-11: Created after operator selected full expedition map as the first-launch layer ambition.
- 2026-05-11: Added dependency on `ticket:20260511-self-host-routing-infrastructure` after operator selected self-host routing.
- 2026-05-12: Updated current state after data foundation and routing infrastructure tickets closed. Map layer implementation should not start until the operator selects or confirms visual encoding direction for the bird/weather/routing layer set.
- 2026-05-12: Operator selected `Expedition Radar` as the first map visual encoding. Marked active and compiled `packet:20260512T145001Z-full-expedition-map-layers` for bounded implementation.
- 2026-05-12: Implementation packet completed. Added MapLibre/OpenFreeMap Expedition Radar map layers and recorded `evidence:20260512-full-expedition-map-layers-validation`; moved to review for fresh-context audit/final acceptance rather than closing from the implementation context.
- 2026-05-12: Fresh-context audit `audit:20260512-full-expedition-map-layers` returned `clear` with no material findings. Closed ticket with residual risks explicit.
