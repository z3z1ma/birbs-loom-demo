ID: evidence:20260512-source-normalization-tests-validation
Type: Evidence
Status: current
Created: 2026-05-12
Updated: 2026-05-12 16:44 UTC
Supports: ticket:20260511-source-normalization-tests

## Summary

Source normalization test runner setup and adapter-boundary coverage were added for GBIF, NOAA Weather.gov, query validation, and upstream error mapping. Focused tests, lint, typecheck, and production build passed.

## Red Command

Command: `node --test "tests/source-normalization.test.ts"`

Result: failed as expected before runner setup.

Observed failure:

```text
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/Users/alexanderbutler/code_projects/personal/birbs/lib/gbif' imported from /Users/alexanderbutler/code_projects/personal/birbs/tests/source-normalization.test.ts
code: 'ERR_MODULE_NOT_FOUND'
```

Interpretation: Node's built-in test runner could not resolve the app's extensionless TypeScript imports without a loader/runner, matching the packet's source snapshot.

## Green Focused Test Command

Command: `npm test`

Result: passed.

```text
> birbs@0.1.0 test
> tsx --test tests/**/*.test.ts

1..5
# tests 5
# suites 0
# pass 5
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1012.131042
```

## Required Validation Commands

Command: `npm run lint`

Result: passed.

```text
> birbs@0.1.0 lint
> eslint .
```

Command: `npm run typecheck`

Result: passed.

```text
> birbs@0.1.0 typecheck
> tsc --noEmit
```

Command: `npm run build`

Result: passed.

```text
> birbs@0.1.0 build
> next build

✓ Compiled successfully in 1944ms
  Running TypeScript ...
  Finished TypeScript in 1893ms ...
✓ Generating static pages using 6 workers (3/3) in 279ms
```

Parent verification after worker return:

Command: `npm test && npm run lint && npm run typecheck && npm run build`

Result: passed at 2026-05-12 16:38 UTC. `npm test` again passed all 5 tests, followed by successful lint, typecheck, and Next.js 16.2.6 production build.

Post-audit `FIND-001` fix verification:

Change: adjusted the GBIF missing-field fixture in `tests/source-normalization.test.ts` to omit `eventDate` entirely instead of using an invalid date string, so missing-date coverage matches `ACC-001` exactly.

Command: `npm test && npm run lint && npm run typecheck && npm run build`

Result: passed at 2026-05-12 16:44 UTC. `npm test` passed all 5 tests, followed by successful lint, typecheck, and Next.js 16.2.6 production build.

## Test Files And Coverage

Test file: `tests/source-normalization.test.ts`

Coverage areas:

- GBIF normalization of valid records, missing species/date/license fields, empty results, and upstream error responses. Missing date coverage uses an omitted `eventDate` fixture after audit finding `FIND-001`.
- NOAA normalization of point metadata success, unavailable point/weather data warnings, and upstream error responses.
- Query validation for coordinate bounds, date range order, radius bounds, and result-size limits.

## Not Verified

- No live GBIF or NOAA network calls were made by this evidence; tests use mocked `globalThis.fetch` responses.
- No browser runtime check was run for this packet because the requested scope was automated adapter-boundary coverage and build validation.

## Residual Risks

- Upstream APIs may add new fields or response variants not represented by these fixtures.
- Existing `npm install` output still reports 2 moderate vulnerabilities; remediation was outside this packet's write scope and not attempted.
