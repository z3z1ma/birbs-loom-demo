ID: ticket:20260511-source-normalization-tests
Type: Ticket
Status: closed
Created: 2026-05-11
Updated: 2026-05-12
Risk: medium - hardens external API normalization and failure semantics used by later analytics.
Priority: medium - should follow the first vertical slice before analytics expansion.
Depends On: ticket:20260511-trip-briefing-data-foundation

## Summary

Harden the source normalization boundary with fixtures and tests after the first vertical slice establishes concrete code paths. The closure claim is: representative GBIF and NOAA payloads, missing-field cases, and upstream errors are covered by automated checks at the adapter boundary.

## Related Records

- `plan:20260511-bird-analytics-production-app` - parent plan.
- `spec:public-bird-weather-data` - validation, source caveats, normalization, and failure state contract.
- `spec:launch-quality` - verification posture for automated checks and residual risks.
- `packet:20260512T162959Z-source-normalization-tests` - consumed Ralph implementation packet for test-first source normalization hardening.
- `evidence:20260512-source-normalization-tests-validation` - red/green test, lint, typecheck, and build evidence for this ticket.
- `audit:20260512-source-normalization-tests` - fresh-context audit that found `FIND-001` before closure.
- `audit:20260512-source-normalization-tests-reaudit` - fresh-context re-audit that accepted the `FIND-001` disposition.

## Scope

May change tests, fixtures, data adapter modules, error mapping, and small refactors needed to make source normalization testable. Must not add new sources or change dashboard feature scope except to preserve tested behavior.

## Acceptance

ACC-001: GBIF normalization tests cover valid records, missing species/date/license fields, empty results, and upstream error responses.

ACC-002: NOAA normalization tests cover point metadata success, unavailable point/weather data, and upstream error responses.

ACC-003: Query validation tests cover coordinate bounds, date range order, radius bounds, and result-size limits.

ACC-004: Test and build commands pass, or failures are recorded with concrete blockers.

## Current State

Closed. `packet:20260512T162959Z-source-normalization-tests` added the first-party `tsx` test runner setup and adapter-boundary tests for GBIF, NOAA, upstream error mapping, and query validation. Initial audit `audit:20260512-source-normalization-tests` found `FIND-001`; the GBIF missing-date fixture now omits `eventDate`, and post-fix `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` all passed. Re-audit `audit:20260512-source-normalization-tests-reaudit` returned `clear` with no material findings. Residual risks: tests use representative mocked payloads rather than live upstream behavior or exhaustive variants, no browser runtime behavior is tested here, NOAA forecast-fetch failure is not separately forced, and npm vulnerability remediation remains outside this ticket.

## Journal

- 2026-05-11: Created as the second execution unit in the production app plan.
- 2026-05-11: Updated dependency from the cancelled broad vertical slice to `ticket:20260511-trip-briefing-data-foundation`.
- 2026-05-12: Marked active and launched `packet:20260512T162959Z-source-normalization-tests` for test-first source normalization hardening.
- 2026-05-12: Moved to review after adding `tests/source-normalization.test.ts`, `npm test` via `tsx`, and evidence `evidence:20260512-source-normalization-tests-validation`; focused tests, lint, typecheck, and build passed.
- 2026-05-12: Fresh-context audit `audit:20260512-source-normalization-tests` returned `changes-needed` with `FIND-001`. Adjusted the GBIF fixture to omit `eventDate` so missing-date coverage matches `ACC-001`; validation and re-audit remain next.
- 2026-05-12: Reran `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` after the `FIND-001` fix; all passed. Moved back to review for re-audit/acceptance.
- 2026-05-12: Fresh-context re-audit `audit:20260512-source-normalization-tests-reaudit` returned `clear` with no material findings. Closed ticket with residual risks explicit.
