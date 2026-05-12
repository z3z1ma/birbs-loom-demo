ID: research:20260511-map-first-no-credential
Type: Research
Status: completed
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This research evaluates credential-free map strategies for the operator-selected map-first trip briefing. The recommended first-launch route is MapLibre GL JS with OpenFreeMap public vector styles, while keeping the tile/style URL configurable and documenting the no-SLA risk. The strictest production-control route is self-hosted Protomaps/PMTiles, but that is a larger deployment and data-ops slice.

## Question

Which map-first picker strategy can support a showpiece expedition-planner MVP without requiring API credentials, while preserving production-readiness honesty?

## Scope

Covered:

- Browser map renderers suitable for a Next.js app.
- Credential-free public tile/style sources.
- Self-hosted no-credential options.
- Production constraints around attribution, SLA, rate limits, caching, and source-switching.

Excluded:

- Paid or API-key map providers.
- Full geocoding/place search strategy, unless later selected by the operator.
- Offline maps.

## Method And Sources

- OpenStreetMap tile usage policy, accessed 2026-05-11: https://operations.osmfoundation.org/policies/tiles/.
- OpenStreetMap vector tile usage policy, accessed 2026-05-11: https://operations.osmfoundation.org/policies/vector/.
- Leaflet API reference 1.9.4, accessed 2026-05-11: https://leafletjs.com/reference.html.
- MapLibre GL JS documentation, accessed 2026-05-11: https://maplibre.org/maplibre-gl-js/docs/.
- OpenFreeMap homepage, quick start, and terms, accessed 2026-05-11: https://openfreemap.org/, https://openfreemap.org/quick_start/, https://openfreemap.org/tos/.
- Protomaps PMTiles and basemap download docs, accessed 2026-05-11: https://docs.protomaps.com/pmtiles/ and https://docs.protomaps.com/basemaps/downloads.

## Findings

- OpenStreetMap data is free, but OSMF-hosted tile servers are community-funded, best-effort, and have no SLA. Their policies require attribution, identifiable User-Agent/referer behavior, caching, no bulk downloading, and may block usage that degrades service. This makes OSMF public tiles a poor primary launch dependency for a high-ambition production app.
- Leaflet 1.9.4 is a stable lightweight interactive map library with click, marker, keyboard, geolocation, tile, and vector support. It is simpler than MapLibre but raster-tile oriented unless paired with plugins.
- MapLibre GL JS is a TypeScript/WebGL browser map renderer for vector tiles controlled by style documents. It is better aligned with a distinctive showpiece map because it supports vector styling, markers, controls, animations, and PMTiles protocols.
- OpenFreeMap provides public vector styles for MapLibre, states no registration, no API keys, no cookies, no limits on map views/requests, commercial usage allowed, and required attribution. Its terms say the service is provided as-is/as-available, with no warranties or SLA, and may be discontinued.
- Protomaps PMTiles enables self-hosted map tiles as a single archive read by HTTP range requests. It can work directly in browsers with MapLibre, Leaflet, or OpenLayers. A full planet basemap is roughly 120GB through zoom 15, but regional extracts are possible.

## Tradeoffs

- MapLibre plus OpenFreeMap public styles: best first-launch balance for no credentials, showpiece vector maps, and speed. Risk is external no-SLA dependency; mitigate by making style URL configurable, showing attribution, and documenting fallback/self-host path.
- MapLibre plus self-hosted Protomaps/PMTiles region extract: strongest production control and no third-party tile dependency, but requires a map data build/download/extract/deploy slice and hosting that supports range requests.
- Leaflet plus OSMF public raster tiles: simplest implementation, but weak production posture for a public showpiece due OSMF tile capacity/no-SLA policy and less distinctive visual control.

## Rejected Paths And Null Results

- OSMF `tile.openstreetmap.org` as the primary production basemap is rejected for launch because the policy emphasizes limited donated capacity, best-effort availability, no SLA, and possible blocking. It can be used for local development only if policy requirements are followed.
- Credentialed commercial map providers are rejected for the current no-credential requirement.

## Conclusions

For the first showpiece trip briefing, use MapLibre GL JS as the map renderer. Choose between OpenFreeMap public styles for speed/no-key launch with no-SLA risk, or Protomaps/PMTiles self-hosting for stronger production control at the cost of a separate map-data deployment slice. Avoid OSMF public raster/vector tiles as the primary production dependency.

## Recommendations

- Ask the operator to choose the map strategy before implementation resumes.
- If choosing OpenFreeMap, update the implementation tickets to include MapLibre, attribution, configurable style URL, no-SLA disclosure, and a later self-hosting follow-up.
- If choosing Protomaps/PMTiles, add a separate map-data hosting ticket before showpiece UI implementation.
- Preserve map-source terms and attribution requirements in the MVP spec and deployment hardening ticket.

## Open Questions

- Whether the operator accepts OpenFreeMap no-SLA risk for first launch.
- Whether the target deployment platform can host PMTiles with HTTP range requests if self-hosting is chosen.
- Whether place search/geocoding is still out of scope for the first launch.

## Related Records

- `spec:bird-analytics-mvp` - owns the map-first picker behavior requirement.
- `plan:20260511-bird-analytics-production-app` - should consume the selected map strategy.
