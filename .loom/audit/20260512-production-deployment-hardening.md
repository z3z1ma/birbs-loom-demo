# Production Deployment Hardening Audit

ID: audit:20260512-production-deployment-hardening
Type: Audit
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12
Audited: 2026-05-12 17:34 UTC
Target: ticket:20260511-production-deployment-hardening

## Summary

Fresh-context audit reviewed the production deployment hardening ticket, implementation packet, validation evidence, owner specs, README, security headers, API cache/error behavior, and relevant source boundaries. The implementation mostly supports the deployment-readiness documentation and validation claims, but one material cache/error-posture mismatch should be resolved or explicitly dispositioned before closure.

## Target

The target is `ticket:20260511-production-deployment-hardening`, specifically acceptance criteria `ACC-001` through `ACC-005`, the closure-supporting evidence in `evidence:20260512-production-deployment-hardening-validation`, and the implementation packet output from `packet:20260512T172109Z-production-deployment-hardening`.

## Audit Scope And Lenses

Scope covered acceptance, evidence sufficiency, scope control, security/cache posture, deployment-readiness overclaiming, and follow-through for the named ticket and packet. Review focused on `README.md`, `next.config.ts`, `/api/analytics`, `/api/routing`, `lib/http.ts`, `lib/query.ts`, `lib/gbif.ts`, `lib/noaa.ts`, `lib/routing.ts`, `package.json`, and limited nearby source needed to verify OpenFreeMap style configurability and geolocation behavior.

Out of scope: live deployment, browser runtime retesting, Valhalla graph build or route verification, OpenFreeMap availability testing, accessibility-tree audit, dependency remediation, implementation changes, ticket closure, and broader product/spec direction.

## Context And Evidence Reviewed

- Ralph packet: `packet:20260512T173033Z-audit-production-deployment-hardening` - bounded fresh-context review contract and write scope.
- Ticket: `ticket:20260511-production-deployment-hardening` - scope, acceptance criteria, evidence reference, and current review state.
- Implementation packet: `packet:20260512T172109Z-production-deployment-hardening` - worker contract and reported validation output, treated as claims.
- Evidence: `evidence:20260512-production-deployment-hardening-validation` - command outputs, ACC mapping, observed limitations, and residual risks.
- Plan/specs: `plan:20260511-bird-analytics-production-app`, `spec:bird-analytics-mvp`, `spec:public-bird-weather-data`, `spec:map-command-center`, `spec:regional-valhalla-routing`, and `spec:launch-quality` - intended behavior, launch-quality bar, and residual-risk continuity.
- `README.md` - deployment commands, Node-compatible host assumption, configuration, public-source/API posture, cache/rate-limit/error posture, release checklist, rollback assumptions, OpenFreeMap notes, Valhalla dependency, and residual risks.
- `next.config.ts` - security headers and same-origin geolocation permissions policy.
- `app/api/analytics/route.ts` - analytics validation, source-failure handling, and cache headers.
- `app/api/routing/route.ts` - routing validation, outside-region/unconfigured/source-error handling, and cache headers.
- `lib/http.ts`, `lib/query.ts`, `lib/gbif.ts`, `lib/noaa.ts`, `lib/routing.ts` - source boundary, timeout, validation, NOAA User-Agent, GBIF query, and Valhalla boundary behavior.
- `components/expedition-map.tsx` and `components/dashboard.tsx` - limited nearby source check for configurable OpenFreeMap style URL, visible attribution, caveats, and optional browser geolocation.
- `package.json` - validation scripts and dependency context.
- Command output: no validation commands were rerun in this audit; existing evidence command excerpts were inspected.

## Findings

### FIND-001: Analytics upstream source failures are cached as successful responses despite the documented no-store error posture

Severity: medium. Confidence: high.

`README.md` documents that error, validation, unconfigured, outside-region, and source-error responses use `Cache-Control: no-store` so transient or corrective states are not retained by shared caches. `evidence:20260512-production-deployment-hardening-validation` similarly claims analytics validation/error responses use `no-store` and maps that to `ACC-003`.

Source inspection shows `/api/analytics` returns `Cache-Control: no-store` only for query validation errors. GBIF and NOAA upstream failures are caught with `Promise.allSettled`, represented as source `status: "error"` plus warnings in a 200 analytics payload, and returned with `SUCCESS_CACHE_HEADERS` (`public, s-maxage=900, stale-while-revalidate=3600`). If one or both upstream sources fail transiently, the API can cache the failure state under the same shared success policy that the README says should not retain transient error/source-error states.

This challenges `ACC-003` because the documented cache/error posture and the evidence wording are stronger than the current analytics route behavior. Follow-up should either change analytics caching for source-error/fully-failed upstream payloads, narrow the README/evidence claim so only HTTP validation/routing error responses are `no-store`, or explicitly accept the cached partial-failure posture as residual risk in the ticket before closure.

References: `README.md` lines 63-73; `app/api/analytics/route.ts` lines 25-31, 33-62, 64-86, 104-106; `evidence:20260512-production-deployment-hardening-validation` lines 16 and 113.

## Verdict

Label: `changes-needed`.

The ticket has strong support for `ACC-001`, `ACC-002`, `ACC-004`, and `ACC-005` within the audited scope: README documentation is substantially complete, production build/test/lint/typecheck evidence is recorded, release/rollback/residual-risk language is present, OpenFreeMap launch caveats and style configurability are documented, and implementation stayed inside the no-credential/no-telemetry/no-paid-infrastructure boundary.

`ACC-003` is not yet cleanly supported because the analytics API cache behavior for source failures does not match the broader documented and evidenced no-store error posture. This audit does not claim ticket acceptance or closure; the consuming ticket should resolve or disposition `FIND-001` before closure.

## Required Follow-up

- Resolve or disposition `FIND-001` in the ticket before closure.
- If code changes are made, rerun and record relevant validation for analytics cache/error behavior.
- If the behavior is accepted as intentional, update the consuming ticket or docs/evidence wording so the closure claim does not overstate no-store handling for analytics source failures.

## Residual Risk

- No deployed host was verified; target deployment platform remains unset.
- No live Arizona Valhalla graph or `status: "ok"` route response was verified.
- No browser runtime/geolocation recheck, desktop/mobile screenshot, accessibility-tree audit, or OpenFreeMap availability proof was performed in this audit.
- Moderate `npm audit` findings through `next`/`postcss` remain unresolved per the implementation evidence.
- OpenFreeMap remains a no-SLA public dependency with prior glyph fallback warnings.

## Related Records

- `ticket:20260511-production-deployment-hardening` - consuming surface owns finding disposition and closure decision.
- `evidence:20260512-production-deployment-hardening-validation` - validation claims and limitations reviewed by this audit.
- `packet:20260512T172109Z-production-deployment-hardening` - implementation worker output reviewed as claims.
- `packet:20260512T173033Z-audit-production-deployment-hardening` - fresh-context audit packet that produced this record.
