ID: research:20260511-routing-trails-no-credential
Type: Research
Status: completed
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This research evaluates no-credential routing and trail options for the operator-selected full expedition map. The key conclusion is that production-grade turn-by-turn routing without credentials is not credible through public demo services. A production-ready no-credential path is either self-hosting an open routing engine, or narrowing first launch to trail/context overlays and planning cues without computed turn-by-turn routes.

## Question

How can the first-launch expedition map include routing/trails while preserving no-credential and production-readiness constraints?

## Scope

Covered:

- Public demo routing services and their launch suitability.
- Credentialed routing APIs.
- Self-hostable open routing engines.
- Trail/path data via OpenStreetMap/Overpass and map vector tiles.

Excluded:

- Paid production routing providers.
- Turn-by-turn mobile navigation beyond the web trip briefing.
- Weather radar and live trail conditions.

## Method And Sources

- OSRM API usage policy, accessed 2026-05-11: https://github.com/Project-OSRM/osrm-backend/wiki/Api-usage-policy.
- Valhalla docs, accessed 2026-05-11: https://valhalla.github.io/valhalla/.
- openrouteservice backend docs, accessed 2026-05-11: https://giscience.github.io/openrouteservice/getting-started and https://giscience.github.io/openrouteservice/api-reference/.
- GraphHopper Directions API docs, accessed 2026-05-11: https://docs.graphhopper.com/openapi/routing.
- Overpass API wiki, accessed 2026-05-11: https://wiki.openstreetmap.org/wiki/Overpass_API.
- Nominatim usage policy, accessed 2026-05-11: https://operations.osmfoundation.org/policies/nominatim/.

## Findings

- OSRM's public/demo server policy provides no guarantees, can withdraw access, forbids excessive use, and is best-effort. It is not a strong production dependency for launch routing.
- Valhalla is open source and supports routing, isochrones, elevation, map matching, and offline/regional data. Its public demo server is fair-use with rate limits; published end-user apps are asked to identify themselves. Self-hosting is the production-control path.
- openrouteservice supports directions, isochrones, POIs, elevation, and trail-related route metadata such as steepness/surface/trail difficulty, but public API use requires an account and API key. It can also be self-hosted.
- GraphHopper's hosted Directions API requires an API key and has plan/rate-limit constraints; it conflicts with the no-credential requirement unless self-hosting or credentials are accepted later.
- Overpass API can query OSM ways, routes, and trail/path data in a bounding box without credentials. Public instances are suitable for modest, bounded queries, with example main-instance guidance under 10,000 queries/day and under 1GB/day, but Overpass is not a routing engine and large/dynamic queries can be slow or inappropriate for production at scale.
- Nominatim public geocoding is constrained to 1 request/sec, no autocomplete, and requires caching/proxying for moderate apps. It is not needed for the current map-first picker unless place search is added later.

## Tradeoffs

- Self-host Valhalla or openrouteservice: strongest production route/trail posture, no third-party API credentials for users, supports real routing. Cost is significant infrastructure/data setup and a separate deployment slice.
- Trail/context overlay via OpenFreeMap plus bounded Overpass queries: preserves no credentials and can show nearby paths/trails, but does not provide turn-by-turn routing. Better for first launch if production speed matters.
- Public OSRM/Valhalla demo routing: fastest to prototype, but not production-ready for a showpiece launch due fair-use/no-guarantee terms.
- Hosted GraphHopper/openrouteservice APIs: product-strong, but require API keys and violate the current no-credential constraint.

## Rejected Paths And Null Results

- Public demo routing servers are rejected as production dependencies for first launch.
- Hosted GraphHopper/openrouteservice are rejected while the no-credential requirement remains active.
- Nominatim autocomplete/place search is rejected for first launch unless a separate geocoding strategy is shaped.

## Conclusions

The operator must choose between a larger self-hosted routing/trail infrastructure path and a bounded first-launch trail/context overlay path. If true routing/trails means computed walking routes or turn-by-turn guidance, create a new self-hosted routing infrastructure ticket before the showpiece map ticket. If first launch can mean trail visibility plus route-like planning cues without computed routing, use OpenFreeMap/MapLibre plus bounded Overpass or vector-tile trail context and document the limitation.

## Recommendations

- Ask the operator whether first launch should absorb a self-hosted routing/trails infrastructure slice, or redefine V1 routing/trails as trail context and non-turn-by-turn planning cues.
- If self-hosting is chosen, create a plan execution unit and ticket for routing engine selection/setup before `ticket:20260511-full-expedition-map-layers`.
- If trail/context is chosen, update `spec:bird-analytics-mvp` to explicitly exclude turn-by-turn routing and use `ticket:20260511-full-expedition-map-layers` for bounded trail overlays/cues.

## Open Questions

- Target deployment platform and budget for routing infrastructure.
- Whether first launch needs real computed routes or can launch with trail visibility and planning cues.
- Whether geographic scope can be limited to a region to make self-hosting practical.

## Related Records

- `spec:bird-analytics-mvp` - owns the routing/trail behavior contract.
- `plan:20260511-bird-analytics-production-app` - should consume the chosen route/trail strategy.
- `ticket:20260511-full-expedition-map-layers` - pending map layer implementation ticket.
