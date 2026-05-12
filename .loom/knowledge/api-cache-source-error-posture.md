# API Cache Source Error Posture

ID: knowledge:api-cache-source-error-posture
Type: Knowledge Note
Status: active
Created: 2026-05-12
Updated: 2026-05-12
Triggers: API cache, Cache-Control, source error, partial failure, upstream failure, deployment hardening, analytics route, no-store
Applies To: Birbs API routes, `app/api/analytics/route.ts`, `app/api/routing/route.ts`, `lib/cache.ts`, production deployment hardening

## Summary

In Birbs, HTTP 200 payloads can still carry transient upstream source failures. Cache policy reviews must inspect response body source statuses, not just HTTP status codes.

## Knowledge

`/api/analytics` uses `Promise.allSettled` so GBIF or NOAA failures are represented inside a 200 response as source `status: "error"` plus warnings. Those source-error payloads should use `Cache-Control: no-store`; otherwise a shared cache can retain a transient upstream outage as if it were a successful briefing response.

The current cache helper is `cacheHeadersForSourceStatuses` in `lib/cache.ts`. It returns public shared cache headers only when no source has `status: "error"`. NOAA `warning` statuses remain publicly cacheable because they can represent missing optional metadata rather than a failed source request.

## Use When

Read this before changing API caching, deployment hardening docs, source-status semantics, or analytics/routing error handling.

## Boundaries Or Sources

This note does not decide future product behavior for all partial data. It captures the accepted resolution of `audit:20260512-production-deployment-hardening#FIND-001` for the current Birbs MVP cache posture.

## Related Records

- `audit:20260512-production-deployment-hardening` - original cache/error finding.
- `audit:20260512-production-deployment-hardening-reaudit` - clear re-audit after the fix.
- `evidence:20260512-production-deployment-hardening-validation` - validation and follow-up command evidence.
- `ticket:20260511-production-deployment-hardening` - ticket closure and residual-risk disposition.
