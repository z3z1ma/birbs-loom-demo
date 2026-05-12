ID: evidence:20260512-self-host-routing-infrastructure-validation
Type: Evidence Dossier
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12 07:07 UTC
Observed: 2026-05-12 07:05-07:07 UTC
Supports: ticket:20260511-self-host-routing-infrastructure

## Summary

Validation for the Arizona self-hosted Valhalla routing infrastructure slice. The app now has documentation and a server-side `/api/routing` boundary. No local Arizona Valhalla graph was built or queried; the accepted infrastructure blocker is that Valhalla data build/deployment remains the next infrastructure step.

## Source Observations

- Valhalla docs, fetched 2026-05-12, describe Valhalla as an open source routing engine for OpenStreetMap data and document the public demo server as fair-use/rate-limited with end-user app identification expectations.
- Geofabrik Arizona page, fetched 2026-05-12, lists `arizona-latest.osm.pbf`, modified 6 hours earlier, containing OSM data up to 2026-05-11T20:20:52Z, file size 282 MB, plus `.poly` and update files.
- Valhalla Status API docs, fetched 2026-05-12, state `/status` returns HTTP 200 with `version` and `tileset_last_modified` by default and can be used as a health endpoint.

## Command Validation

`npm run lint`

Result: passed.

```text
> birbs@0.1.0 lint
> eslint .
```

`npm run typecheck`

Result: failed first on a new literal type issue in `lib/routing.ts`, then passed after fixing the parser to return the `"pedestrian"` literal.

```text
> birbs@0.1.0 typecheck
> tsc --noEmit
```

`npm run build`

Result: failed first on the same type issue, then passed after the fix.

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /api/analytics
└ ƒ /api/routing
```

## Routing Boundary Observation

Started the built app with `PORT=3007 npm run start` and queried `/api/routing` without `VALHALLA_URL` configured.

Unconfigured Arizona request:

```text
GET /api/routing?fromLat=31.528&fromLon=-110.7754&toLat=31.539&toLon=-110.756&costing=pedestrian
HTTP/1.1 503 Service Unavailable
status: "unconfigured"
detail: "Set server-side VALHALLA_URL to an Arizona Valhalla service to enable route context."
```

Outside-region request:

```text
GET /api/routing?fromLat=40.0&fromLon=-110.7754&toLat=31.539&toLon=-110.756&costing=pedestrian
HTTP/1.1 422 Unprocessable Entity
status: "outside_region"
detail: "First-launch routing is limited to Arizona coordinates."
```

Both responses included routing caveats that output is planning context and not official navigation, safety, closure, access, or trail-condition guidance.

## Post-Reconciliation Boundary Fix

Parent review found that configured/source-error routing responses initially echoed `VALHALLA_URL` through `sourceUrl`, exposing server-side routing infrastructure details to the browser. `app/api/routing/route.ts` was corrected to return `sourceUrl: null` for configured Valhalla paths.

After that fix, these checks were rerun and passed:

```text
npm run lint
npm run typecheck
npm run build
```

Started the built app with `PORT=3008 VALHALLA_URL=http://127.0.0.1:9 npm run start` and queried a valid Arizona route request. Because the configured Valhalla URL was deliberately unreachable, the expected response was `source_error`.

Observed response summary:

```json
{
  "status": "HTTP/1.1 502 Bad Gateway",
  "bodyStatus": "source_error",
  "detail": "fetch failed",
  "sourceUrl": null
}
```

## Not Verified

- No Arizona Valhalla graph was downloaded or built.
- No live Valhalla `/route` or `/status` response was observed locally.
- Production host sizing, storage, health checks, and update cadence remain deployment work.

## Conclusion

ACC-001 through ACC-004 are supported by the new docs and server boundary. The server boundary keeps `VALHALLA_URL` server-side and does not echo it to clients in the observed source-error path. ACC-005 is satisfied by a recorded blocker rather than a successful local Valhalla route: building and hosting the Arizona Valhalla graph is still required before claiming final routing production readiness.
