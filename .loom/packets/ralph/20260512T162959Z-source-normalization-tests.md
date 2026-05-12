ID: packet:20260512T162959Z-source-normalization-tests
Type: Packet
Status: consumed
Created: 2026-05-12 16:29 UTC
Updated: 2026-05-12 16:35 UTC
Target: ticket:20260511-source-normalization-tests
Packet Kind: Ralph
Mode: execution
Context Style: live-reference
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - hardens external source normalization and introduces first-party automated tests.
Verification Posture: test-first
Change Class: source normalization tests and adapter seam hardening

## Mission

Implement `ticket:20260511-source-normalization-tests` with a test-first posture. Add representative automated checks for GBIF normalization, NOAA normalization, query validation, and upstream error mapping. Add the smallest test runner setup needed to run TypeScript tests in this Next/TypeScript app. Leave the ticket in `review` with evidence if acceptance appears satisfied; do not close the ticket.

## Source Snapshot

The ticket is open and now unblocked because `ticket:20260511-trip-briefing-data-foundation` is closed. The workspace is not a Git repository. First-party tests do not exist yet; current `package.json` has `lint`, `typecheck`, and `build` scripts only. Node is `v22.22.1`, npm is `10.9.4`. Direct Node TypeScript importing works only for isolated files; extensionless local imports in app modules require a runner/loader or compilation support.

## Read Scope

Read current versions of:

- `.loom/tickets/20260511-source-normalization-tests.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/launch-quality.md`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `eslint.config.mjs`
- `lib/gbif.ts`
- `lib/noaa.ts`
- `lib/http.ts`
- `lib/query.ts`
- `lib/analytics.ts`
- `lib/types.ts`
- `app/api/analytics/route.ts`

Read other source files only if needed to understand adapter boundaries or keep tests passing without widening behavior.

## Write Scope

You may change only:

- `package.json`
- `package-lock.json`
- `lib/gbif.ts`
- `lib/noaa.ts`
- `lib/http.ts`
- `lib/query.ts`
- `lib/analytics.ts` only if tests reveal a normalization edge case in the analytics boundary
- test files and fixtures under `tests/` or `lib/**/__tests__/`
- `.loom/tickets/20260511-source-normalization-tests.md`
- `.loom/evidence/20260512-source-normalization-tests-validation.md`
- this packet's `Status`, `Updated`, and `## Worker Output` sections

Do not change dashboard/UI scope, specs, plans, prior tickets, prior evidence, audit records, routing implementation, map implementation, deployment config, or add new public data sources.

## Implementation Scope

Acceptance to satisfy:

- `ACC-001`: GBIF normalization tests cover valid records, missing species/date/license fields, empty results, and upstream error responses.
- `ACC-002`: NOAA normalization tests cover point metadata success, unavailable point/weather data, and upstream error responses.
- `ACC-003`: Query validation tests cover coordinate bounds, date range order, radius bounds, and result-size limits.
- `ACC-004`: Test and build commands pass, or failures are recorded with concrete blockers.

Use tests that exercise public seams where possible. It is acceptable to refactor small pure normalization helpers or dependency seams out of adapter functions if that makes tests honest and keeps runtime behavior unchanged.

## Test-First Expectations

- Add or identify the smallest failing check first and run it to capture the red state.
- Make the smallest scoped implementation/test-runner changes to pass.
- Run the focused test command, then `npm run lint`, `npm run typecheck`, and `npm run build`.
- Preserve red/green command results in `.loom/evidence/20260512-source-normalization-tests-validation.md`.

If adding a test runner is necessary, prefer the smallest dev dependency and script that fits this TypeScript/Next app. Keep dependency additions limited to test execution.

## Evidence Expectations

Create or update `.loom/evidence/20260512-source-normalization-tests-validation.md` with:

- Red test command and expected failure.
- Green focused test command result.
- `npm run lint`, `npm run typecheck`, and `npm run build` results.
- Test files and named coverage areas.
- Not-verified items and residual risks.

## Ticket Update Expectations

Update `.loom/tickets/20260511-source-normalization-tests.md`:

- Keep `Status: active` during implementation.
- Move to `Status: review` if tests/evidence pass and audit/acceptance is next.
- Add this packet and evidence to Related Records.
- Update Current State and Journal concisely.

## Stop Conditions

Return `blocked` or `escalate` if:

- A representative test requires changing API behavior or source contracts beyond the ticket.
- Upstream source fields are too unstable or ambiguous for current expected normalization behavior.
- Tests require a broad architecture change, new data source, credential, network dependency, or UI feature change.
- A safe test runner cannot be added without dependency/tooling risk that should be operator-approved.
- Write scope is too narrow to keep package/test state consistent.

## Worker Output

Fill this section before returning and set `Status: consumed` if output is recorded.

Use this structure:

- Outcome: `continue`.
- Files changed: `package.json`, `package-lock.json`, `tests/source-normalization.test.ts`.
- Records changed: `.loom/tickets/20260511-source-normalization-tests.md`, `.loom/evidence/20260512-source-normalization-tests-validation.md`, `.loom/packets/ralph/20260512T162959Z-source-normalization-tests.md`.
- Evidence gathered: red command `node --test "tests/source-normalization.test.ts"` failed with `ERR_MODULE_NOT_FOUND` before runner setup; green `npm test` passed 5 tests; `npm run lint`, `npm run typecheck`, and `npm run build` passed.
- Acceptance coverage: ACC-001 covered by GBIF valid/missing-field/empty/upstream-error tests; ACC-002 covered by NOAA point metadata/unavailable data/upstream-error tests; ACC-003 covered by coordinate/date/radius/limit validation tests; ACC-004 covered by passing focused test, lint, typecheck, and build commands.
- Not verified: no live upstream network calls; no browser runtime check because this packet scoped automated adapter-boundary coverage and build validation.
- Blockers, risks, or assumptions: no blockers. Fixtures are representative but not exhaustive for future upstream response variants. `npm install` still reports 2 moderate vulnerabilities; remediation was outside packet scope.
- Recommended next move: run fresh-context code/audit review over the test runner setup, test coverage, and evidence, then decide ticket acceptance/closure.
