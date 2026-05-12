ID: audit:20260512-source-normalization-tests
Type: Audit
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12
Audited: 2026-05-12 16:41 UTC
Target: ticket:20260511-source-normalization-tests

## Summary

Fresh-context audit reviewed the source-normalization test setup, validation evidence, changed test files, package changes, and linked records. The auditor returned `changes-needed` with one material finding before closure.

## Target

The audit targeted `ticket:20260511-source-normalization-tests` after `packet:20260512T162959Z-source-normalization-tests` added `tsx`, an `npm test` script, and `tests/source-normalization.test.ts` with GBIF, NOAA, upstream error, and query validation coverage.

## Audit Scope And Lenses

Scope covered `ACC-001` through `ACC-004`, test quality, red/green evidence, dependency/tooling changes, source adapter seams, mocked fixture representativeness, ticket scope boundaries, and overclaiming risk.

Out of scope: live upstream GBIF/NOAA behavior, exhaustive upstream response variants, browser runtime behavior, and npm vulnerability remediation.

## Context And Evidence Reviewed

- Ralph audit packet: `.loom/packets/ralph/20260512T163832Z-audit-source-normalization-tests.md` - bounded fresh-context review contract and returned auditor output.
- `ticket:20260511-source-normalization-tests` - target scope, acceptance, and review state.
- `evidence:20260512-source-normalization-tests-validation` - red/green test, lint, typecheck, build, and parent verification evidence.
- `packet:20260512T162959Z-source-normalization-tests` - implementation handoff and worker output.
- Parent plan and public data/launch quality specs.
- `tests/source-normalization.test.ts`, `package.json`, package-lock `tsx` entries, `lib/gbif.ts`, `lib/noaa.ts`, `lib/http.ts`, `lib/query.ts`, `lib/analytics.ts`, `lib/types.ts`, and `app/api/analytics/route.ts`.

## Findings

FIND-001: `ACC-001` is slightly overclaimed because `tests/source-normalization.test.ts` checks a GBIF record with missing species and license fields, but the date field is present as `eventDate: "not-a-date"` rather than omitted. That exercises invalid-date normalization to `null`, but it does not literally cover the ticket's missing date field case or the evidence claim that missing species/date/license fields are covered.

## Verdict

`changes-needed`. The implementation is otherwise scoped and coherent. `tsx` plus `npm test` is a reasonable minimal TypeScript test runner setup for this Next/TypeScript codebase. GBIF valid records, empty results, and upstream error mapping are covered. NOAA point metadata success, unavailable metadata/forecast URL/daylight data, and point upstream error mapping are covered. Query validation covers coordinate bounds, date order, radius bounds, and result-size limits. The worker stayed inside implementation packet scope and avoided UI, source-contract, and network-test widening.

The red evidence is runner-plumbing evidence only, not behavior-first evidence, but it is represented honestly enough not to block once acceptance coverage is fixed.

## Required Follow-up

Before closure, add or adjust the GBIF fixture/test so a representative record omits `eventDate` entirely while still asserting normalized `eventDate: null`. Re-run and record the focused test command and required validation commands after that change.

## Residual Risk

- Tests use representative mocked GBIF/NOAA payloads and do not prove live upstream behavior or exhaustive upstream variants.
- No browser runtime behavior is tested in this ticket.
- npm vulnerability remediation remains outside this ticket.
- NOAA forecast-fetch failure is covered indirectly as warning-path code by the unavailable-data scenario, but the current test does not separately force a forecast URL response error; this is a non-blocking residual risk.

## Related Records

- `ticket:20260511-source-normalization-tests` - consuming ticket and finding disposition owner.
- `evidence:20260512-source-normalization-tests-validation` - validation evidence.
- `packet:20260512T162959Z-source-normalization-tests` - implementation packet.
- `packet:20260512T163832Z-audit-source-normalization-tests` - fresh-context audit packet.
