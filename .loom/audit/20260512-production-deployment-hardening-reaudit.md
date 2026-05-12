# Production Deployment Hardening Re-Audit

ID: audit:20260512-production-deployment-hardening-reaudit
Type: Audit
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12
Audited: 2026-05-12 17:43 UTC
Target: ticket:20260511-production-deployment-hardening

## Summary

Fresh-context re-audit reviewed the targeted `FIND-001` fix for analytics source-error cache behavior, `ACC-003` support, related README/evidence/ticket wording, and routing cache-header refactor safety. The prior finding appears resolved within the audited scope, and no new material findings were identified.

## Target

The target is `ticket:20260511-production-deployment-hardening`, narrowed to the disposition of `audit:20260512-production-deployment-hardening#FIND-001`, support for `ACC-003`, and closure-story consistency after the targeted cache/error posture fix.

## Audit Scope And Lenses

Scope covered source behavior for analytics source `status: "error"` cache headers, non-error analytics cache behavior, README/evidence/ticket wording alignment, routing cache header preservation after refactor, and whether the prior audit finding remains unresolved.

Lenses used: claim and evidence, acceptance, implementation, scope, and follow-through.

Out of scope: live deployment, browser runtime testing, Valhalla graph build or live route verification, OpenFreeMap availability proof, accessibility audit, dependency remediation, implementation changes, evidence edits, ticket edits, and broader production readiness claims.

## Context And Evidence Reviewed

- Ralph packet: `packet:20260512T174057Z-reaudit-production-deployment-hardening` - bounded re-audit contract and write scope.
- Ticket: `ticket:20260511-production-deployment-hardening` - review state, `ACC-003`, evidence reference, and stated `FIND-001` disposition.
- Prior audit: `audit:20260512-production-deployment-hardening` - original `FIND-001` and `changes-needed` verdict.
- Evidence: `evidence:20260512-production-deployment-hardening-validation` - original validation, follow-up validation excerpt, acceptance mapping, and limitations.
- Implementation packet: `packet:20260512T172109Z-production-deployment-hardening` - implementation output, treated as claims.
- Prior audit packet: `packet:20260512T173033Z-audit-production-deployment-hardening` - prior audit output and limitations.
- `README.md` - cache/rate-limit/error posture, release checklist, and residual-risk wording.
- `lib/cache.ts` - centralized `PUBLIC_API_CACHE_HEADERS`, `NO_STORE_CACHE_HEADERS`, and `cacheHeadersForSourceStatuses` behavior.
- `app/api/analytics/route.ts` - analytics query validation, source status construction, and final cache header selection.
- `app/api/routing/route.ts` - routing validation/unconfigured/outside-region/source-error/public-success cache header behavior after refactor.
- `tests/analytics.test.ts` - focused cache-policy test for analytics source failures and warning/non-error cache behavior.
- `package.json` - validation script definitions.
- Command rerun: `npm test` at 2026-05-12 17:43 UTC passed with 8 tests, including `analytics source failures are not cached by shared caches`.

## Findings

None - no material findings within audited scope.

The prior `FIND-001` appears resolved by current source inspection: analytics builds source statuses before response, `cacheHeadersForSourceStatuses(sources)` returns `Cache-Control: no-store` when any source has `status: "error"`, and non-error statuses including NOAA `warning` continue to use the public shared cache headers. `README.md`, evidence, and ticket wording now match that behavior without claiming live deployment or broader runtime verification. Routing cache behavior still applies `no-store` to validation, outside-region, unconfigured, and source-error responses while keeping successful route responses publicly cacheable.

## Verdict

Label: `clear`.

Within this narrow re-audit scope, `audit:20260512-production-deployment-hardening#FIND-001` is resolved and `ACC-003` is now cleanly supported by source inspection, README/evidence/ticket wording, and the rerun test suite. This verdict does not close or accept the ticket; it indicates the consuming ticket may consider closure if it retains the already-recorded residual risks and does not overclaim unverified deployment/runtime behavior.

## Required Follow-up

- The consuming ticket may consider closure with residual risks explicitly retained.
- Do not erase the documented limitations: no deployed host verification, no live Arizona Valhalla route-ok proof, no browser/geolocation runtime check, no OpenFreeMap availability proof, no accessibility-tree audit, and unresolved moderate `npm audit` findings.
- If future changes alter analytics source statuses or API cache headers, rerun the focused cache-policy tests and update evidence as needed.

## Residual Risk

- Full validation was not rerun in this re-audit; existing evidence records a prior full pass after the fix, and this audit reran only `npm test`.
- No production deployment host, live Valhalla graph, route-ok response, browser runtime/geolocation behavior, desktop/mobile screenshots, accessibility-tree audit, OpenFreeMap availability, or npm vulnerability remediation was verified in this pass.
- OpenFreeMap remains a public no-SLA dependency, and the target deployment platform remains unset.

## Related Records

- `audit:20260512-production-deployment-hardening` - prior audit with original `FIND-001`.
- `evidence:20260512-production-deployment-hardening-validation` - validation and follow-up command evidence consumed by this re-audit.
- `ticket:20260511-production-deployment-hardening` - consuming surface owns closure and residual-risk disposition.
- `packet:20260512T174057Z-reaudit-production-deployment-hardening` - re-audit packet that produced this record.
