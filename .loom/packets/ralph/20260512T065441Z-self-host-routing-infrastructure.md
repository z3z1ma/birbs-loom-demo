ID: packet:20260512T065441Z-self-host-routing-infrastructure
Type: Packet
Status: consumed
Created: 2026-05-12 06:54 UTC
Updated: 2026-05-12 07:05 UTC
Target: ticket:20260511-self-host-routing-infrastructure
Packet Kind: Ralph
Mode: execution
Context Style: hybrid
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: high - routing infrastructure scope can become expensive or over-broad.
Verification Posture: observation-first
Change Class: source-driven routing infrastructure boundary

## Mission

Complete the bounded routing-infrastructure slice for `ticket:20260511-self-host-routing-infrastructure`: document Arizona regional Valhalla as the selected self-hosted path, define data/build/update/deployment expectations, and add a server-side app integration boundary or documented stub contract that downstream map-layer work can consume.

Do not build a full Valhalla graph unless the local environment already makes that safe and quick. Do not add hosted routing API keys, public demo routing dependencies, paid services, unrelated geocoding, weather radar, global routing data, or final map UI.

## Context To Trust

Read these live references before source changes:

- `.loom/tickets/20260511-self-host-routing-infrastructure.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/bird-analytics-mvp.md`
- `.loom/specs/regional-valhalla-routing.md`
- `.loom/specs/map-command-center.md`
- `.loom/research/20260511-routing-trails-no-credential.md`
- `.loom/knowledge/operator-preference-design-involvement.md`

Source facts gathered before packet compilation:

- Valhalla docs describe Valhalla as an open source routing engine for OpenStreetMap data with routing, matrix, isochrones, elevation sampling, map matching, and tour optimization: https://valhalla.github.io/valhalla/
- Valhalla docs note the public demo server is fair-use/rate-limited and published end-user apps should identify themselves, so this project must not depend on that demo for production: https://valhalla.github.io/valhalla/
- Valhalla official Docker README documents `ghcr.io/valhalla/valhalla-scripted:latest`, `/custom_files` volume, `tile_urls`, `build_admins`, `build_time_zones`, `build_elevation`, `build_tar`, `server_threads`, and local port `8002`: https://raw.githubusercontent.com/valhalla/valhalla/master/docker/README.md
- Valhalla Mjolnir getting-started docs say extracts can be downloaded from Geofabrik, `valhalla_build_config` creates config, and `valhalla_build_tiles --config ... <extract.pbf>` builds graph tiles; a planet conversion example used quad-core CPU, 16 GB RAM, SSD, and about 15 hours without elevation: https://valhalla.github.io/valhalla/mjolnir/getting_started_guide/
- Valhalla Route API docs show local requests at `localhost:8002/route?json={...}`, require two or more locations with `lat`/`lon`, include a `costing` model, and list `pedestrian` as the standard walking route model: https://valhalla.github.io/valhalla/api/turn-by-turn/api-reference/
- Valhalla Status API docs say `/status` returns HTTP 200 with `version` and `tileset_last_modified` by default and can act as a health endpoint: https://valhalla.github.io/valhalla/api/status/api-reference/
- Geofabrik Arizona page provides `arizona-latest.osm.pbf`, last modified during packet compilation with all OSM data up to 2026-05-11T20:20:52Z, size about 282 MB on the summary page, plus `.poly` and update files; older listed dated PBFs are around 296 MB: https://download.geofabrik.de/north-america/us/arizona.html

## Read Scope

The worker may read:

- All repository files needed to understand the current Next.js app and Loom graph.
- Official Valhalla, Geofabrik, and OpenStreetMap source pages needed to verify current commands, APIs, data paths, attribution, and operational constraints.

## Write Scope

The worker may change only:

- Routing documentation under `docs/**` or `README.md`.
- Server-side routing boundary files under `app/api/**` and `lib/**`.
- Config or TypeScript files only if required by the routing boundary.
- `.loom/tickets/20260511-self-host-routing-infrastructure.md`.
- `.loom/evidence/**` records/artifacts needed for validation observations.
- This packet file's `Status`, `Updated`, and `## Worker Output` sections.

Do not edit specs, plan, research, constitution, knowledge, unrelated tickets, data-foundation behavior except as needed to link docs, final map UI, generated dependencies, or files outside this workspace.

## Acceptance Focus

Check the ticket acceptance criteria directly:

- `ACC-001`: regional Valhalla selected with source-backed rationale and rejected alternatives recorded.
- `ACC-002`: first-launch geographic scope is Arizona and bounded enough to avoid full-planet default.
- `ACC-003`: local development and production deployment expectations are documented, including data build/update path, required compute/storage, and operational risks.
- `ACC-004`: app has a server-side integration boundary or documented stub contract for route/trail context.
- `ACC-005`: verification includes either a successful local route/trail response for Arizona or a recorded blocker explaining the remaining infrastructure step.

## Implementation Guidance

Prefer minimal source changes:

- Add a documentation file that a future agent can use to build/run Arizona Valhalla without rereading this chat.
- Add a server-side route boundary such as `/api/routing` if it can be cleanly typed without new dependencies. It should validate coordinates, keep requests inside the Arizona first-launch region, avoid browser exposure of Valhalla internals, use `VALHALLA_URL` only server-side, and return a clear unconfigured/outside-region/source-error shape when Valhalla is unavailable.
- If no local Valhalla service is present, verify the stub/unconfigured and outside-region responses and record that as the accepted infrastructure blocker for `ACC-005`.
- Keep route/trail output as planning context, not official navigation or safety guidance.

## Verification Expectations

Use observation-first verification:

- Run `npm run lint`.
- Run `npm run typecheck`.
- Run `npm run build`.
- Verify the routing boundary behavior locally if implemented. At minimum verify unconfigured and outside-region responses; verify a live Valhalla route only if a local service is already available or can be started without broad infrastructure work.
- Preserve observations in an evidence record under `.loom/evidence/`.

Do not claim final routing production readiness if no local Valhalla graph was built and queried.

## Stop Conditions

Stop and return `blocked` or `escalate` if:

- Current source docs contradict the selected Valhalla/Arizona direction.
- The implementation would require global routing data, hosted API credentials, paid services, public demo routing, or operator budget/platform decisions.
- Building or downloading routing data would be too large, destructive, credential-touching, or outside the packet's bounded scope.
- Server-side routing boundary design requires a durable spec change before implementation.
- Verification cannot be gathered and the blocker is not concrete enough to record.

## Worker Output

Fill this before returning and set `Status: consumed` if output is recorded.

- Outcome: completed. Added Arizona self-hosted Valhalla documentation and a server-side `/api/routing` boundary that validates pedestrian route coordinates, enforces the Arizona first-launch region, keeps `VALHALLA_URL` server-side, and returns clear `unconfigured`, `outside_region`, `source_error`, or `ok` shapes.
- Files changed: `docs/arizona-valhalla-routing.md`, `lib/routing.ts`, `app/api/routing/route.ts`.
- Records changed: `.loom/tickets/20260511-self-host-routing-infrastructure.md`, `.loom/evidence/20260512-self-host-routing-infrastructure-validation.md`, `.loom/packets/ralph/20260512T065441Z-self-host-routing-infrastructure.md`.
- Evidence or validation output: fetched current Valhalla/Geofabrik/Status API source pages; `npm run lint` passed; `npm run typecheck` failed once on a new literal type issue then passed after fix; `npm run build` failed once on the same issue then passed after fix; built app route checks returned expected `503 unconfigured` and `422 outside_region` responses.
- Not verified: no Arizona Valhalla graph was downloaded, built, hosted, or queried; no live Valhalla `/route` or `/status` response was observed; production host sizing and update cadence were documented but not executed.
- Blockers, risks, or assumptions: ACC-005 is satisfied by a concrete recorded blocker, not live route proof. Final routing production readiness still depends on building/deploying the Arizona graph and observing a successful local/deployed route. Arizona region enforcement is a coarse bounding box, not a polygon clip.
- Recommended next move: run fresh-context code/quality review and Loom audit for this ticket, then either close with the recorded infrastructure blocker or create the follow-up Valhalla graph build/deployment ticket before map-layer work needs live routes.
