ID: spec:map-command-center
Type: Spec
Status: active
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This spec owns the map command center. The first launch uses MapLibre GL JS with OpenFreeMap public vector styles, hybrid point selection, and a full expedition map layer set that integrates bird, weather/daylight, and routing/trail context.

## Requirements

REQ-001: The first-launch location input MUST be map-first, with the selected point driving the trip briefing query.

REQ-002: The map MUST use MapLibre GL JS with OpenFreeMap public vector styles unless the operator revises the map strategy.

REQ-003: The implementation MUST preserve visible attribution, configurable style URL, and explicit OpenFreeMap no-SLA/discontinuation risk notes.

REQ-004: The map-first picker MUST support hybrid point selection: click map, drag pin, optional browser geolocation, and editable coordinate fields that stay in sync with the selected point.

REQ-005: The trip briefing layout MUST be a map command center where the map is the primary spatial anchor and briefing panels orbit selected point and query context.

REQ-006: The map command center MUST include a full expedition map layer set: selected point, search radius, GBIF observations or clusters, top-species or recency highlighting, weather/daylight cues, and routing/trail context supplied by `spec:regional-valhalla-routing`.

REQ-007: Map layers MUST include legends and caveats that prevent interpreting occurrence points as population abundance or routing output as official navigation guidance.

## Scenarios

SCN-001: Given a user clicks the map, drags the expedition pin, uses browser geolocation, or edits coordinates, when the point changes, then query coordinates and map state stay synchronized. Exercises REQ-001, REQ-004.

SCN-002: Given data has loaded, when the user views the map, then bird observations, radius, weather/daylight cues, and routing/trail context appear as bounded expedition layers. Exercises REQ-005, REQ-006, REQ-007.

SCN-003: Given OpenFreeMap tiles/styles are unavailable, when the map fails to load, then the user sees a graceful map-source failure and can still understand the selected point if possible. Exercises REQ-003.

## Boundaries And Non-Goals

- No paid maps by default.
- No place search/geocoding in this spec.
- No live weather radar unless separately researched and approved.
- No full-planet routing data in the map layer implementation.

## Evidence Plan

- Browser evidence should capture desktop and mobile map-first selection, map attribution, layer legends, and fallback/error state.
- Network observation should verify map style/tile requests use the selected configurable style URL.

## Open Questions

- Exact visual encoding for bird clusters, daylight/weather cues, and route/trail layers remains implementation design work inside ticket scope.

## Related Records

- `research:20260511-map-first-no-credential` - map source strategy.
- `spec:regional-valhalla-routing` - routing/trail layer source contract.
- `spec:trip-briefing-experience` - user workflow consuming the map.
