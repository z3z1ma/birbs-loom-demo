ID: evidence:20260512-advanced-analytics-filters-validation
Type: Evidence Dossier
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12 17:06 UTC
Observed: 2026-05-12 16:51-17:06 UTC
Supports: ticket:20260511-advanced-analytics-filters

## Summary

Validation evidence for the advanced analytics filters implementation. The change adds server-derived season, dataset, and issue distributions from loaded GBIF records, client-side grouping controls, and recent-record filters that explicitly apply only to the loaded sample.

## Test-First Observation

`npm test`

Result: failed before implementation as expected. New analytics tests reported missing `seasonDistribution` derived fields as `undefined`; existing source-normalization tests still passed.

## Commands Observed

`npm test`

Result: passed after implementation. 7 tests passed across analytics and source normalization.

`npm run typecheck`

Result: passed.

`npm run lint`

Result: passed. A post-record rerun initially caught the browser probe artifact under `.loom` for CommonJS `require` imports; the artifact was made lint-neutral and the final rerun passed.

`npm run build`

Result: passed with Next.js 16.2.6. Routes observed: `/` static, `/_not-found` static, `/api/analytics` dynamic, `/api/routing` dynamic.

Parent verification after worker return:

Command: `npm test && npm run lint && npm run typecheck && npm run build`

Result: passed at 2026-05-12 17:06 UTC. `npm test` passed all 7 tests, followed by successful lint, typecheck, and Next.js 16.2.6 production build.

## Browser Runtime Observation

Started the built app with `PORT=3012 npm run start` and observed `http://localhost:3012` in headless Google Chrome through `playwright-core`.

Artifacts:

- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/desktop-advanced-analytics.png`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/desktop-dataset-grouping.png`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/desktop-issue-filter.png`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/mobile-advanced-analytics.png`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/browser-observations.json`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/browser-probe.cjs`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/server.log`

Desktop viewport `1440x1100` observation summary:

- Hero copy still read `Stage one field outing from the map.`
- Loaded-sample grouping panel was present.
- Source posture and caveats sections were visible.
- `/api/analytics` returned HTTP 200.
- `/api/routing` returned HTTP 503 and the existing unconfigured route boundary remained visible.
- OpenFreeMap style, sprite, planet metadata, vector tile, and Noto font requests returned HTTP 200. The known OpenFreeMap `Open Sans Regular,Arial Unicode MS Regular/0-255.pbf` font fallback returned HTTP 404 with local glyph fallback warnings.

Interaction observation summary:

- Changing `Group loaded records by` to `GBIF dataset key` changed the grouping panel to the dataset bucket view and showed dataset-key counts from loaded records.
- Changing `Group loaded records by` to `Issue flags` changed the grouping panel to quality-flag counts, including `No listed issues`, `Continent derived from coordinates`, `Taxon id not found`, and `Coordinate rounded` in the live loaded sample.
- Changing `Filter recent loaded records` to `Records with listed issues` changed the recent-record table to the filtered loaded-sample state and preserved copy stating the filter applies only to the 16 recent loaded records shown.

Mobile viewport `390x844` observation summary:

- Grouping control was visible.
- Recent-record filter was visible.
- Map canvas was visible.

## Empty And Partial States

- Automated tests covered empty derived analytics states for no loaded GBIF records.
- Automated tests covered partial-data notes for records lacking usable event month and dataset key.
- The live browser run did not happen to produce missing-month or missing-dataset partial notes; the source-inspected/tested state is recorded here instead of forced through upstream data manipulation.

## Acceptance Coverage

- ACC-001: Supported. Users can group loaded analytics by season, month, basis of record, GBIF dataset key, and issue flags, and can filter the recent loaded sample by human observations or issue presence.
- ACC-002: Supported. Additional derived trend/distribution views now include season, dataset bucket, and quality-issue distributions, with empty and partial-data states covered by tests/source inspection.
- ACC-003: Supported. Analytics calculations are covered by `tests/analytics.test.ts`.
- ACC-004: Supported. Existing caveats, source posture, validation behavior, and no-abundance copy remain visible; a new caveat clarifies grouping/table filters slice only the loaded GBIF sample.

## Not Verified

- No formal screen-reader or accessibility-tree audit was run.
- Live browser data did not force GBIF empty results or missing-month/missing-dataset partial notes; those states were covered by automated tests and source inspection.
- No live Arizona Valhalla route was queried because `VALHALLA_URL` is not configured and no Arizona Valhalla graph exists in this workspace.
- No operator visual acceptance or fresh-context audit has accepted the implementation.

## Residual Risks

- OpenFreeMap remains an external public no-SLA dependency, with known glyph fallback 404/warnings observed.
- Browser console also observed the pre-existing route-unconfigured HTTP 503 and a MapLibre warning, `Expected value to be of type number, but found null instead.` The map and analytics UI still rendered in the observed desktop/mobile runs.
- Analytics are limited to the loaded GBIF result window, not every upstream match.
