ID: ticket:20260511-production-deployment-hardening
Type: Ticket
Status: closed
Created: 2026-05-11
Updated: 2026-05-12
Risk: medium - prepares public deployment posture, caching policy, and operational readiness.
Priority: medium - should follow the core behavior being implemented.
Depends On: ticket:20260511-advanced-analytics-filters

## Summary

Prepare the bird analytics app for real production deployment. The closure claim is: the app has documented deployment commands, configuration expectations, production build evidence, caching/error policy, and a release checklist without adding secret-dependent services by default.

## Related Records

- `plan:20260511-bird-analytics-production-app` - parent plan.
- `spec:bird-analytics-mvp` - umbrella product identity.
- `spec:launch-quality` - production-readiness and evidence expectations.
- `spec:map-command-center` - OpenFreeMap launch caveats and configurable map style URL.
- `spec:regional-valhalla-routing` - self-hosted Arizona Valhalla deployment risks.

## Scope

May change deployment config, README, security/cache headers, error handling polish, operational checklist, and CI/build scripts. Must not add private credentials, telemetry vendors, or paid infrastructure unless separately authorized.

## Acceptance

ACC-001: README documents local development, production build, deployment assumptions, and source/API constraints.

ACC-002: Production build passes and any remaining warnings or deployment risks are recorded.

ACC-003: Caching, rate-limit posture, and error handling for public APIs are documented and reflected in code where framework-appropriate.

ACC-004: A release checklist names verification steps, rollback assumptions, and known residual risks.

ACC-005: OpenFreeMap attribution, configurable style URL, no-SLA/discontinuation risk, and future self-host PMTiles option are documented before launch.

## Evidence

- `evidence:20260512-production-deployment-hardening-validation` - documents source/config changes, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit` risk observation, and the `FIND-001` follow-up validation.
- `audit:20260512-production-deployment-hardening` - fresh-context audit found `FIND-001`; ticket disposition is that the finding was accepted and resolved by changing analytics source-error cache headers to `no-store`, adding a focused test, and updating docs/evidence.
- `audit:20260512-production-deployment-hardening-reaudit` - fresh-context re-audit returned `clear`; no material findings within the re-audit scope and prior `FIND-001` resolved.

## Current State

Closed. README now documents local development, production build/start, Node-compatible deployment assumptions, configuration, public source/API constraints, cache/rate-limit/error posture, release checklist, rollback assumptions, OpenFreeMap attribution/configurability/no-SLA risk/future self-host PMTiles option, Valhalla dependency, and residual risks. Code aligns with that posture by allowing same-origin browser geolocation while denying microphone/camera/payment, centralizing API cache headers, keeping successful API responses publicly cacheable, and using `Cache-Control: no-store` for validation errors, analytics payloads with source `status: "error"`, and routing unconfigured/outside-region/source-error responses. Validation evidence records `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` passing after the `FIND-001` fix; `npm audit` still reports unresolved moderate `next`/`postcss` vulnerabilities. Fresh-context audit found `FIND-001`, the finding was fixed, and re-audit `audit:20260512-production-deployment-hardening-reaudit` returned `clear`. Residual risks remain explicit: target deployment platform unset, no deployed host verification, no live Arizona Valhalla route-ok proof, no browser/geolocation runtime recheck in this ticket, no OpenFreeMap availability proof, no accessibility-tree audit, and npm vulnerability remediation remains separate.

## Journal

- 2026-05-11: Created as the fourth execution unit in the production app plan.
- 2026-05-11: Added OpenFreeMap launch documentation requirements after operator selected the map strategy.
- 2026-05-12: Started execution after `ticket:20260511-advanced-analytics-filters` closed. Compiled `packet:20260512T172109Z-production-deployment-hardening` for bounded implementation and validation.
- 2026-05-12: Completed packet implementation and validation. Created `evidence:20260512-production-deployment-hardening-validation`; moved ticket to review for fresh-context audit rather than closure.
- 2026-05-12: Fresh-context audit `audit:20260512-production-deployment-hardening` returned `changes-needed` with `FIND-001` on analytics source-failure cache behavior. Accepted finding and began targeted fix.
- 2026-05-12: Resolved `FIND-001` by applying no-store cache headers to analytics source-error payloads, updating docs/evidence, and adding a focused cache-policy test. Reran `npm test && npm run lint && npm run typecheck && npm run build`; all passed. Returned ticket to review for re-audit.
- 2026-05-12: Fresh-context re-audit `audit:20260512-production-deployment-hardening-reaudit` returned `clear`; closed ticket with residual deployment/runtime risks retained explicitly.
