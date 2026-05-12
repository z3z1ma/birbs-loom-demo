# Birbs

Birbs is a production-oriented web application for birding trip briefings. The first slice defaults to Sonoita Creek Preserve in the Patagonia, Arizona area and uses no-credential public data sources:

- GBIF occurrence search for bird records filtered to Aves (`classKey=212`).
- NOAA Weather.gov for location and weather context through server-side requests with an identifying User-Agent.
- iNaturalist is verified as a no-credential bird observation source with `taxon_id=3`, but is intentionally planned for a later normalization ticket.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The default query is centered on the Patagonia-Sonoita Creek Preserve Visitor Center at `31.5279879, -110.7754152`, using the public Nominatim/OpenStreetMap result captured in `packet:20260512T063638Z-trip-briefing-data-foundation`. The app rounds that practical expedition anchor to `31.5280, -110.7754` for request defaults.

## Production Build And Start

```bash
npm run build
npm run start
```

`npm run start` serves the built Next.js app and expects the build output from `npm run build`. The deployment target is intentionally platform-neutral until the operator selects a host; use a Node-compatible Next.js runtime that supports server-side route handlers, outbound HTTPS requests, and environment variables.

Do not use static export for the first launch. The app depends on server-side API routes for GBIF, NOAA Weather.gov, and the private Valhalla boundary.

## Configuration

Required for production:

```bash
BIRBS_USER_AGENT="birbs-analytics/1.0 (https://your-domain.example, contact@example.com)"
```

NOAA Weather.gov requires an identifying User-Agent. The local fallback is non-secret and suitable only for development.

Optional production configuration:

```bash
NEXT_PUBLIC_OPENFREEMAP_STYLE_URL="https://tiles.openfreemap.org/styles/liberty"
VALHALLA_URL="http://your-private-valhalla-service:8002"
```

`NEXT_PUBLIC_OPENFREEMAP_STYLE_URL` changes the MapLibre/OpenFreeMap style URL exposed to browsers. Keep attribution visible when changing it.

`VALHALLA_URL` is read only by the server-side `/api/routing` route. Leave it unset to preserve the documented route-unconfigured state until an Arizona Valhalla service exists.

No API keys, user accounts, persistent storage, private data, telemetry vendors, or paid services are required by default.

## Public Source And API Posture

- `/api/analytics` validates latitude, longitude, radius, result limit, and date range before upstream calls where practical.
- GBIF requests use public occurrence search filtered to birds (`classKey=212`), coordinate-bearing records, a bounded result limit, and a derived bounding box.
- NOAA requests run server-side with `BIRBS_USER_AGENT` and preserve NOAA source status or warnings in the response.
- `/api/routing` validates pedestrian route coordinates, rejects non-Arizona coordinates with `status: "outside_region"`, and returns `status: "unconfigured"` when `VALHALLA_URL` is not set.
- API validation errors return actionable messages and do not expose stack traces.
- Source failures are surfaced as source-specific warnings or error statuses so successful data can still render where possible.

## Cache And Rate-Limit Posture

Successful public API responses use shared response caching:

```text
Cache-Control: public, s-maxage=900, stale-while-revalidate=3600
```

Upstream fetches also use framework revalidation: GBIF for 30 minutes and NOAA point/forecast requests for 15 minutes. Validation errors, analytics payloads with source `status: "error"`, and routing unconfigured/outside-region/source-error responses use `Cache-Control: no-store` so transient or corrective states are not retained by shared caches.

The app does not implement a custom request-rate limiter. Production hosts should rely on platform request limits, CDN controls, and source-aware monitoring until a separate rate-limit ticket is shaped.

## OpenFreeMap And MapLibre

The map uses MapLibre GL JS and the public OpenFreeMap style URL by default. OpenFreeMap/OpenStreetMap attribution is rendered through the map attribution control and source caveats are visible in the map panel.

OpenFreeMap is a no-key public map source with no service-level agreement for this app. Launch readiness should treat style/tile/glyph availability as a residual operational risk. If public availability, glyph warnings, or discontinuation risk becomes unacceptable, the recommended next direction is a separately scoped self-hosted PMTiles or other self-hosted vector-tile path; do not silently switch to a paid map provider.

Browser geolocation is optional. The document `Permissions-Policy` allows same-origin geolocation while disabling microphone, camera, and payment APIs. Location stays in the browser until the user runs a briefing.

## Valhalla Routing Dependency

First-launch routing/trail context is Arizona-scoped, self-hosted Valhalla behind the app server. The browser calls `/api/routing`; it does not call Valhalla directly.

See `docs/arizona-valhalla-routing.md` for the selected data source, local build path, runtime configuration, production expectations, and operational risks. A production launch that claims live route context still needs a built Arizona graph, a deployed private Valhalla service, and a successful route observation.

## Verification

Run these before review or launch:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

For release evidence, record command outcomes, build warnings, unavailable services, and residual risks in Loom evidence before claiming production readiness.

## Release Checklist

- Confirm the selected deployment host supports Node-compatible Next.js route handlers and outbound HTTPS.
- Set `BIRBS_USER_AGENT` to a real production contact string.
- Decide whether `VALHALLA_URL` remains intentionally unset or points to a verified private Arizona Valhalla service.
- Confirm `NEXT_PUBLIC_OPENFREEMAP_STYLE_URL` and visible attribution.
- Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`.
- Smoke-test the deployed app on desktop and mobile, including map load, optional geolocation prompt behavior, default analytics response, invalid query handling, partial source status, and routing-unconfigured or route-ok state.
- Record residual risks and evidence links in the active Loom ticket before closure.

## Rollback Assumptions

The app has no user accounts, database migrations, persistent writes, or private stored data in the first launch. Rollback is expected to be a platform redeploy to the previous app artifact and, if applicable, restoring the prior environment-variable set.

Valhalla graph data and service rollout are separate from the Next.js app. If a routing deployment fails, unset or revert `VALHALLA_URL` to return the UI to the documented route-unconfigured planning state while preserving bird/weather briefing behavior.

## Source Caveats

GBIF occurrence data is not a standardized abundance survey. Records can include human observations, preserved specimens, audio-derived records, and records with data-quality issues. Birbs surfaces those caveats in the UI and treats counts as public occurrence analytics, not population estimates.

NOAA Weather.gov supplies current point metadata and forecast context, not historical weather correlation. Routing output is planning context only and is not official navigation, access, closure, trail-condition, or safety guidance.

## Known Residual Risks

- Target deployment platform remains unset; production docs assume a Node-compatible host.
- No live Arizona Valhalla graph is configured in this workspace, so live route-ok behavior is not verified here.
- OpenFreeMap remains a public no-SLA dependency; prior evidence observed glyph fallback warnings.
- Browser geolocation behavior depends on browser permission prompts and secure-context deployment.
- Runtime browser checks, accessibility-tree audit, upstream forced-failure browser states, and npm vulnerability remediation require separate evidence or follow-up if not covered by the current ticket.

## Loom Records

- `.loom/research/20260511-no-credential-bird-data.md`
- `.loom/specs/bird-analytics-mvp.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/trip-briefing-experience.md`
- `.loom/specs/map-command-center.md`
- `.loom/specs/regional-valhalla-routing.md`
- `.loom/specs/launch-quality.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/tickets/20260511-trip-briefing-data-foundation.md`
- `.loom/tickets/20260511-production-deployment-hardening.md`
