ID: spec:bird-analytics-mvp
Type: Spec
Status: active
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This umbrella spec defines the high-level MVP identity and routes detailed behavior to focused owner specs. The product is a production-oriented birding field-intelligence application: an expedition-planning trip briefing centered on a map command center, public bird/weather data, and Arizona regional routing/trail context.

## Product Direction

The operator-selected direction is field intelligence, not a personal notebook or detached data-quality lab. The first launch should help a birder plan a field outing around place, timing, weather, likely birds, trail/routing context, and source uncertainty.

Detailed behavior is owned by focused specs:

- `spec:trip-briefing-experience` owns the expedition-planner workflow, default anchor, and briefing structure.
- `spec:public-bird-weather-data` owns GBIF, NOAA, source caveats, and no-credential data behavior.
- `spec:map-command-center` owns map-first interaction, MapLibre/OpenFreeMap, hybrid point selection, and full expedition map layers.
- `spec:regional-valhalla-routing` owns Arizona-scoped self-hosted Valhalla routing/trail behavior.
- `spec:launch-quality` owns showpiece quality, responsive/accessibility expectations, and verification evidence.

## Requirements

REQ-001: The MVP MUST be an expedition-planning field-intelligence product for birders planning one outing, not a private notebook, generic analytics dashboard, or broad GIS platform.

REQ-002: The MVP MUST satisfy the public data behavior defined by `spec:public-bird-weather-data`.

REQ-003: The MVP MUST satisfy the trip briefing workflow defined by `spec:trip-briefing-experience`.

REQ-004: The MVP MUST satisfy the map command center behavior defined by `spec:map-command-center`.

REQ-005: The MVP MUST satisfy the Arizona regional Valhalla behavior defined by `spec:regional-valhalla-routing`.

REQ-006: The MVP MUST satisfy the showpiece and launch evidence bar defined by `spec:launch-quality`.

## Scenarios

SCN-001: Given a first-time user opens the app, when no custom point has been selected, then the product presents an Arizona expedition-planning trip briefing rather than a generic dashboard. Exercises REQ-001, REQ-003, REQ-004.

SCN-002: Given public data or routing services partially fail, when the briefing renders, then the product preserves source transparency and graceful degradation according to the owner specs. Exercises REQ-002, REQ-005, REQ-006.

SCN-003: Given the launch candidate is reviewed, when evidence is gathered, then the app has source, UI, routing, build, browser, and residual-risk evidence aligned to the focused specs. Exercises REQ-002 through REQ-006.

## Boundaries And Non-Goals

- No user accounts, private checklist storage, or credentialed integrations in the MVP.
- No eBird API integration until an operator explicitly accepts an API-key requirement.
- No claims that occurrence counts represent true population abundance.
- No historical weather correlation in the first slice; NOAA Weather.gov is current/forecast/context only unless separate research finds a credential-free historical path.
- No paid maps, geocoding, or third-party telemetry by default.
- No site comparison or target-species workflow in the first implementation slice.

## Evidence Plan

- Use each focused spec's evidence plan for behavior-specific validation.
- Use `spec:launch-quality` for cross-cutting launch evidence, browser observations, and residual-risk posture.
- Keep this umbrella spec as a routing surface, not the owner of detailed acceptance.

## Open Questions

- Target deployment platform remains unset; assume a Node-compatible host until specified.
- Long-term data retention and caching policy remains unset; first slice should use server response caching only.

## Related Records

- `research:20260511-no-credential-bird-data` - source findings and rejected credentialed paths.
- `research:20260511-map-first-no-credential` - source-backed map-first picker options and production tradeoffs.
- `research:20260511-routing-trails-no-credential` - source-backed routing/trail options and production tradeoffs.
- `spec:public-bird-weather-data` - owns public data source behavior.
- `spec:trip-briefing-experience` - owns expedition-planning workflow behavior.
- `spec:map-command-center` - owns map-first picker and map layer behavior.
- `spec:regional-valhalla-routing` - owns Arizona self-hosted routing behavior.
- `spec:launch-quality` - owns showpiece quality and evidence posture.
- `plan:20260511-bird-analytics-production-app` - decomposes production build execution.
