ID: evidence:20260512-production-deployment-hardening-validation
Type: Evidence Dossier
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12
Observed: 2026-05-12 17:27 UTC and 2026-05-12 17:39 UTC

## Summary

Validation dossier for `ticket:20260511-production-deployment-hardening` after the production deployment hardening implementation packet.

Observed source/config changes:

- `README.md` now documents local development, production build/start, Node-compatible deployment assumptions, required and optional environment variables, public source/API posture, cache/rate-limit posture, error handling posture, OpenFreeMap launch caveats, Valhalla deployment dependency, release checklist, rollback assumptions, and residual risks.
- `next.config.ts` now allows same-origin browser geolocation through `Permissions-Policy: geolocation=(self)` while keeping microphone, camera, and payment disabled.
- `app/api/analytics/route.ts` keeps successful public responses cacheable and adds `Cache-Control: no-store` to validation/error responses.
- `app/api/routing/route.ts` keeps successful route responses cacheable and adds `Cache-Control: no-store` to validation, outside-region, unconfigured, and source-error responses.
- Follow-up for `audit:20260512-production-deployment-hardening#FIND-001`: `lib/cache.ts` centralizes public/no-store API cache headers, `app/api/analytics/route.ts` now returns `Cache-Control: no-store` when any upstream source has `status: "error"`, `README.md` now names that analytics source-error cache behavior, and `tests/analytics.test.ts` includes a focused cache-policy test.

## Commands Observed

### `npm test`

Outcome: pass.

Excerpt:

```text
# tests 7
# suites 0
# pass 7
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 578.066792
```

### `npm run lint`

Outcome: pass.

Excerpt:

```text
> birbs@0.1.0 lint
> eslint .
```

No lint errors were printed.

### `npm run typecheck`

Outcome: pass.

Excerpt:

```text
> birbs@0.1.0 typecheck
> tsc --noEmit
```

No TypeScript errors were printed.

### `npm run build`

Outcome: pass.

Excerpt:

```text
▲ Next.js 16.2.6 (Turbopack)

  Creating an optimized production build ...
✓ Compiled successfully in 2.2s
  Running TypeScript ...
  Finished TypeScript in 1996ms ...
  Collecting page data using 6 workers ...
  Generating static pages using 6 workers (0/3) ...
✓ Generating static pages using 6 workers (3/3) in 283ms
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /api/analytics
└ ƒ /api/routing
```

### `npm audit`

Outcome: residual risk observed, not remediated.

Excerpt:

```text
postcss  <8.5.10
Severity: moderate
PostCSS has XSS via Unescaped </style> in its CSS Stringify Output - https://github.com/advisories/GHSA-qx2v-qp2m-jg93
fix available via `npm audit fix --force`
Will install next@9.3.3, which is a breaking change
node_modules/postcss
  next  9.3.4-canary.0 - 16.3.0-canary.5
  Depends on vulnerable versions of postcss
  node_modules/next

2 moderate severity vulnerabilities
```

## Follow-up Commands Observed For FIND-001

After `audit:20260512-production-deployment-hardening` found `FIND-001`, the analytics source-failure cache behavior was changed and the full validation gate was rerun.

### `npm test && npm run lint && npm run typecheck && npm run build`

Outcome: pass.

Excerpt:

```text
# Subtest: analytics source failures are not cached by shared caches
ok 3 - analytics source failures are not cached by shared caches
...
1..8
# tests 8
# pass 8
# fail 0

> birbs@0.1.0 lint
> eslint .

> birbs@0.1.0 typecheck
> tsc --noEmit

> birbs@0.1.0 build
> next build

✓ Compiled successfully in 1807ms
Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /api/analytics
└ ƒ /api/routing
```

## What This Shows

- ACC-001 is supported by source inspection of `README.md` after edits: local development, production build/start, deployment assumptions, configuration, and source/API constraints are documented.
- ACC-002 is supported by `npm run build` completing successfully. Remaining build/deployment risks are recorded below.
- ACC-003 is supported by source inspection and validation: successful API responses retain shared cache headers; validation errors, analytics payloads with source `status: "error"`, and routing unconfigured/outside-region/source-error responses now use `Cache-Control: no-store`; README documents cache, rate-limit, and error posture. The follow-up cache-policy test covers the analytics source-error case raised by `audit:20260512-production-deployment-hardening#FIND-001`.
- ACC-004 is supported by source inspection of `README.md`: release checklist, rollback assumptions, verification steps, and residual risks are documented.
- ACC-005 is supported by source inspection of `README.md`: OpenFreeMap attribution posture, configurable style URL, no-SLA/discontinuation risk, and future self-host PMTiles direction are documented.

## What This Does Not Show

- This evidence does not close `ticket:20260511-production-deployment-hardening`; fresh-context audit remains required before closure.
- This evidence does not prove a deployed production host, because the target platform remains unset.
- This evidence does not verify a live Arizona Valhalla graph or `status: "ok"` route response; `VALHALLA_URL` is not configured in this workspace.
- This evidence does not perform browser runtime checks, desktop/mobile screenshots, accessibility-tree audit, OpenFreeMap network inspection, or successful geolocation prompt verification after the permissions-policy change.
- This evidence does not remediate `npm audit` findings; the observed forced fix would make a breaking Next.js version change outside this packet scope.
- This evidence does not prove OpenFreeMap service availability or eliminate prior glyph fallback/no-SLA risk.

## Related Records

- `ticket:20260511-production-deployment-hardening`
- `packet:20260512T172109Z-production-deployment-hardening`
- `spec:launch-quality`
- `spec:map-command-center`
- `spec:regional-valhalla-routing`
