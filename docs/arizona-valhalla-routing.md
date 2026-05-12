# Arizona Valhalla Routing

The first-launch routing path is self-hosted regional Valhalla scoped to Arizona. This keeps the MVP no-credential in production, avoids public demo routing dependencies, and prevents the default infrastructure path from becoming a full-planet graph.

## Selected Path

- Engine: Valhalla, self-hosted from OpenStreetMap-derived graph tiles.
- Region: Arizona first, using Geofabrik's Arizona extract as the launch data source.
- App boundary: browser/UI code calls the app's server-side `/api/routing` route; only the server reads `VALHALLA_URL`.
- Initial costing: `pedestrian`, because first-launch route/trail context is for walking-oriented expedition planning.
- Output posture: planning context only, not official navigation, safety, closure, access, or trail-condition guidance.

## Rejected Alternatives

- Public OSRM or Valhalla demo routing servers are rejected for production because they are fair-use/best-effort services and not launch infrastructure.
- Hosted GraphHopper or openrouteservice APIs are rejected while the no-credential requirement remains active.
- Full-planet routing data is rejected for first launch because Arizona is sufficient for the selected region and materially lowers build, storage, and operations risk.
- Nominatim/place search is out of scope because the current product uses a map-first point picker rather than geocoding.

## Data Source

Use Geofabrik's Arizona OpenStreetMap extract:

- Summary page: `https://download.geofabrik.de/north-america/us/arizona.html`
- PBF extract: `https://download.geofabrik.de/north-america/us/arizona-latest.osm.pbf`
- Polygon: `https://download.geofabrik.de/north-america/us/arizona.poly`

The packet source check observed the Arizona PBF at about 282 MB on the Geofabrik summary page on 2026-05-12. Treat exact size and timestamp as live source facts and recheck before a production build.

## Local Build Path

Do not build the graph as part of normal app install or build. Build Valhalla separately when infrastructure work is explicitly being performed.

Minimal local path, adapted from Valhalla's Mjolnir and Docker docs:

```bash
mkdir -p valhalla-data
curl -L "https://download.geofabrik.de/north-america/us/arizona-latest.osm.pbf" -o valhalla-data/arizona-latest.osm.pbf
docker run --rm -it -p 8002:8002 -v "$PWD/valhalla-data:/custom_files" ghcr.io/valhalla/valhalla-scripted:latest
```

For a repeatable production build, generate and version the non-secret Valhalla config separately, then run `valhalla_build_tiles --config ... arizona-latest.osm.pbf` in the Valhalla environment. Use the official Docker image and `/custom_files` volume convention unless the deployment platform requires a custom image.

## Runtime Configuration

Set the app server environment variable:

```bash
VALHALLA_URL=http://localhost:8002
```

Then call the app boundary, not Valhalla directly from UI code:

```text
/api/routing?fromLat=31.528&fromLon=-110.7754&toLat=31.539&toLon=-110.756&costing=pedestrian
```

Expected boundary responses:

- `200` with `status: "ok"` when `VALHALLA_URL` points at a working Arizona Valhalla service.
- `503` with `status: "unconfigured"` when `VALHALLA_URL` is unset.
- `422` with `status: "outside_region"` when either coordinate is outside the Arizona first-launch bounding region.
- `502` with `status: "source_error"` when the configured Valhalla service fails or returns a non-OK response.

## Production Expectations

- Build and host Arizona graph tiles outside the Next.js app build.
- Keep Valhalla private to the app/server network where possible; expose only `/api/routing` to browsers.
- Mount graph/config data as durable storage or bake it into a routing image after confirming rebuild/update workflow.
- Use Valhalla `/status` as the service health endpoint and track `tileset_last_modified` for data freshness.
- Rebuild from the latest Geofabrik Arizona extract on an operator-approved cadence; do not silently expand to neighboring states or planet data.
- Size compute/storage from the Arizona extract and Valhalla tile output, then remeasure after elevation/admin/time-zone options are chosen.

## Operational Risks

- OSM extract updates can change route availability, access tags, and trail/road topology.
- Elevation, admins, time zones, and tar options improve output but add build/runtime complexity.
- Container CPU, memory, and storage needs are separate from the Next.js app and must be validated on the chosen host.
- The current app boundary verifies unconfigured and outside-region behavior, but production readiness still requires a built Arizona graph and a successful Valhalla route observation.
