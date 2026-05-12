ID: spec:public-bird-weather-data
Type: Spec
Status: active
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This spec owns public bird/weather data behavior for the MVP. The first launch uses no-credential public sources: GBIF for bird occurrences and NOAA Weather.gov for weather/location context. iNaturalist remains planned for later normalized integration.

## Requirements

REQ-001: The app MUST let a user analyze public bird occurrence data for a chosen latitude, longitude, radius, and date range without requiring API credentials or user authentication.

REQ-002: The app MUST retrieve bird occurrence data through a server-side integration boundary that validates query inputs, constrains result size, handles upstream failures, and returns normalized analytics-ready records.

REQ-003: The first occurrence source MUST be GBIF filtered to birds (`classKey=212`) and coordinate-bearing records.

REQ-004: The app MUST not imply GBIF occurrence records are casual birdwatching checklists or population abundance estimates.

REQ-005: The app MUST retrieve NOAA Weather.gov context through server-side code that supplies an identifying User-Agent and preserves cache/rate-limit behavior.

REQ-006: Data responses MUST include source names, upstream descriptions or URLs, data freshness where available, license/source caveats where available, and visible partial-failure status.

REQ-007: Baseline analytics MUST include total matched records, loaded records, species richness, top observed species, monthly distribution, basis/source mix when available, and representative recent records.

REQ-008: Invalid query input MUST be rejected before upstream calls where practical, with actionable error messages and no stack traces.

## Scenarios

SCN-001: Given valid query inputs, when the app requests public data, then GBIF and NOAA are queried server-side and normalized into a trip-briefing data shape. Exercises REQ-001 through REQ-007.

SCN-002: Given GBIF records have missing species, dates, coordinates, license, or issue fields, when analytics are computed, then unknown values are labeled or excluded appropriately without crashing. Exercises REQ-002, REQ-004, REQ-006, REQ-007.

SCN-003: Given GBIF or NOAA fails, when the briefing renders, then successful source data still appears and source-specific failure is visible. Exercises REQ-006, REQ-008.

## Boundaries And Non-Goals

- No eBird API integration until an operator accepts API-key requirements.
- No iNaturalist first-launch integration; it is planned after source normalization hardening.
- No historical weather correlation in the first source contract.
- No population abundance claims.

## Evidence Plan

- Run server-side validation checks or tests for query bounds, date range, radius, and result-size limits.
- Verify a default query returns normalized GBIF and NOAA data or records source-specific failures.
- Verify source caveats are present in API response and UI.

## Open Questions

- Whether historical weather correlation will be researched later.
- Long-term cache/storage policy beyond server response caching.

## Related Records

- `research:20260511-no-credential-bird-data` - source findings and rejected credentialed paths.
- `spec:bird-analytics-mvp` - umbrella product spec.
