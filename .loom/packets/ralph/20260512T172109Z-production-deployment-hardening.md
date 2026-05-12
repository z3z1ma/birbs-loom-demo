# Production Deployment Hardening Implementation

ID: packet:20260512T172109Z-production-deployment-hardening
Type: Packet
Status: consumed
Created: 2026-05-12 17:21 UTC
Updated: 2026-05-12 17:27 UTC
Target: ticket:20260511-production-deployment-hardening
Packet Kind: Ralph
Mode: execution
Context Style: live-reference
Worker: subagent
Branch: unknown - `git status --short` failed because this workspace is not a Git repository
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - production deployment posture, public API cache/error behavior, security headers, and release guidance can mislead launch readiness if overstated
Verification Posture: observation-first
Change Class: deployment hardening documentation and small framework config/API header alignment

## Mission

Prepare `ticket:20260511-production-deployment-hardening` for review by implementing the smallest scoped production-readiness changes needed for deployment docs, cache/security posture, and launch checklist. Keep the app no-credential by default and avoid introducing private services, telemetry vendors, paid infrastructure, or secret-dependent behavior.

## Context Bundle

Records:

- `ticket:20260511-production-deployment-hardening` - executable scope and acceptance criteria.
- `plan:20260511-bird-analytics-production-app` - sequencing and residual risks.
- `spec:bird-analytics-mvp` - product identity and deployment-platform open question.
- `spec:public-bird-weather-data` - no-credential GBIF/NOAA behavior, server-side User-Agent, source caveats, invalid query behavior.
- `spec:map-command-center` - MapLibre/OpenFreeMap requirements, style URL configurability, no-SLA/discontinuation caveat, optional geolocation.
- `spec:regional-valhalla-routing` - self-hosted Arizona Valhalla, server-side integration boundary, routing caveats.
- `spec:launch-quality` - production readiness evidence and no-secrets launch bar.
- `knowledge:operator-preference-design-involvement` - do not lock new product/design direction without operator selection; this packet should stay inside already-shaped deployment hardening.

Evidence Or Artifacts:

- Existing validation/audit records from prior closed tickets may be read for residual-risk continuity, but do not rewrite them.

Files, Diffs, Or External References:

- `README.md` - currently minimal; should receive production/deployment hardening content.
- `next.config.ts` - current security headers include `Permissions-Policy: geolocation=()` while the UI has optional browser geolocation.
- `app/api/analytics/route.ts` - public analytics API response cache/error posture.
- `app/api/routing/route.ts` - public routing API response cache/error posture and Valhalla env dependency.
- `lib/http.ts`, `lib/gbif.ts`, `lib/noaa.ts`, `lib/query.ts`, `lib/routing.ts` - source boundary behavior to inspect before documenting.
- `components/dashboard.tsx`, `components/expedition-map.tsx` - UI behavior that may affect deployment docs, geolocation policy, and OpenFreeMap style env docs.
- `docs/arizona-valhalla-routing.md` - existing Valhalla deployment strategy; link rather than duplicate when possible.
- `package.json` - scripts and deployment commands.

## Read Scope

- The records and files named in `## Context Bundle`.
- Nearby tests under `tests/**/*.test.ts` when deciding validation commands.
- Package metadata needed to run existing project checks.

## Write Scope

Records Or Artifacts:

- `.loom/tickets/20260511-production-deployment-hardening.md` - update status/current state/journal/evidence references as work progresses.
- `.loom/evidence/20260512-production-deployment-hardening-validation.md` - create validation evidence dossier if checks are run.
- this packet - fill `## Worker Output` and set `Status: consumed` when output is recorded.

Source Paths:

- `README.md` - deployment, configuration, cache/rate-limit/error posture, release checklist, residual risks.
- `next.config.ts` - small framework-appropriate header changes if needed.
- `app/api/analytics/route.ts` - cache-control/error header alignment if needed.
- `app/api/routing/route.ts` - cache-control/error header alignment if needed.
- `package.json` or other config only if directly necessary for acceptance.

## Source Snapshot

- `ticket:20260511-production-deployment-hardening` is active as of 2026-05-12.
- `ticket:20260511-advanced-analytics-filters` is closed according to the parent plan.
- `git status --short` failed in `/Users/alexanderbutler/code_projects/personal/birbs` with `fatal: not a git repository (or any of the parent directories): .git`; use careful file inspection because no Git diff is available.
- Current `README.md` covers local dev, lint/typecheck/build verification, NOAA User-Agent, source caveats, and Loom records, but not production deployment assumptions, release checklist, API cache/error posture, or OpenFreeMap operational risk in launch-ready detail.
- Current `next.config.ts` sets `Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=()`, which blocks optional browser geolocation despite `spec:map-command-center` requiring it as part of the hybrid point picker.
- Current `/api/analytics` and successful `/api/routing` responses send `Cache-Control: public, s-maxage=900, stale-while-revalidate=3600`; validation/unconfigured/outside-region/source-error routing responses do not currently set explicit cache headers.
- `VALHALLA_URL` is not configured in this workspace, and no live Arizona Valhalla graph has been verified.
- OpenFreeMap is still an external no-SLA public style/tile dependency with observed glyph fallback warnings in prior evidence.

## Task

1. Inspect the named files and records enough to verify the current implementation and avoid documenting false behavior.
2. Update production/deployment docs so `README.md` clearly covers local development, production build/start, Node-compatible deployment assumptions, required/optional environment variables, public source/API constraints, OpenFreeMap attribution/no-SLA/configurable style URL/future self-host PMTiles option, Valhalla deployment dependency, cache/rate-limit posture, error handling posture, release checklist, rollback assumptions, and known residual risks.
3. Adjust framework config or API headers only where the existing implementation contradicts the shaped behavior or cache/error posture. In particular, resolve the geolocation permissions-policy mismatch if it is still present.
4. Do not add credentials, telemetry vendors, paid services, user accounts, persistent storage, new source integrations, broad refactors, or unrelated dependency remediation.
5. Run validation appropriate to acceptance: at minimum `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`. If `npm audit` is run, treat it as risk observation; do not claim remediation unless remediation occurs inside scope.
6. Create or update the evidence dossier with commands run, outcomes, warnings, and limitations.
7. Move the ticket to `review` when implementation and validation are complete, not `closed`; fresh-context audit is still required before closure.

## Launch

Subagent launch should be thin: read this packet first, stay inside its read/write scopes, update the allowed records/files, and return the output contract.

## Evidence, Review, Or Verification Expectations

- Preserve observed validation output in `evidence:20260512-production-deployment-hardening-validation`.
- Evidence should map observations to `ACC-001` through `ACC-005` without claiming acceptance.
- Note residual risks explicitly, including any unavailable live Valhalla route, OpenFreeMap no-SLA/glyph warnings, deployment platform unset, npm audit vulnerabilities if still present, and any browser/runtime checks not performed.
- Do not perform fresh-context audit in this implementation packet; prepare the ticket for audit by moving it to `review`.

## Stop Conditions

- Stop with `blocked` if a deployment platform choice is required to make an implementation change rather than documenting the Node-compatible assumption.
- Stop with `escalate` if the work would require secrets, paid infrastructure, telemetry, private data, user accounts, persistent storage, or a hosted routing API.
- Stop with `blocked` if validation cannot run because dependencies or scripts are missing and the fix would exceed the declared scope.
- Stop with `escalate` if source inspection reveals a product/design decision not already shaped by the existing specs.
- Do not silently broaden into live Valhalla graph build/deployment.

## Output Contract

The worker must update this packet or return output with:

- outcome: `continue`, `stop`, `blocked`, or `escalate`
- files changed
- records changed
- evidence, review findings, validation output, or observations gathered
- what was not verified or reviewed
- blockers, risks, or assumptions discovered
- recommended next move for the consuming surface

If this run supports closure, acceptance, evidence, audit, research, knowledge, or future recovery, preserve this output in the packet or in a cited durable record; do not leave it only in transient launch output.

## Worker Output

outcome: stop

Files changed:

- `README.md`
- `next.config.ts`
- `app/api/analytics/route.ts`
- `app/api/routing/route.ts`

Records changed:

- `.loom/evidence/20260512-production-deployment-hardening-validation.md`
- `.loom/tickets/20260511-production-deployment-hardening.md`
- `.loom/packets/ralph/20260512T172109Z-production-deployment-hardening.md`

Evidence, review findings, validation output, or observations gathered:

- Created `evidence:20260512-production-deployment-hardening-validation` with command outcomes, source/config observations, ACC-001 through ACC-005 mapping, warnings, and limitations.
- `npm test` passed: 7 tests passed, 0 failed.
- `npm run lint` passed with no lint errors printed.
- `npm run typecheck` passed with no TypeScript errors printed.
- `npm run build` passed on Next.js 16.2.6; `/` prerendered static, `/api/analytics` and `/api/routing` dynamic.
- `npm audit` observed 2 moderate vulnerabilities through `next`/`postcss`; suggested forced fix would install `next@9.3.3`, a breaking change, so no remediation was performed inside this packet.

What was not verified or reviewed:

- No fresh-context audit was performed by this implementation packet.
- No deployed production host was verified because target deployment platform remains unset.
- No live Arizona Valhalla graph or `status: "ok"` route response was verified; `VALHALLA_URL` remains unset in this workspace.
- No browser runtime, desktop/mobile screenshot, accessibility-tree, OpenFreeMap network, or successful geolocation prompt recheck was performed in this packet.
- No npm vulnerability remediation was attempted.

Blockers, risks, or assumptions discovered:

- Production docs assume a Node-compatible Next.js host that supports route handlers, outbound HTTPS, and environment variables.
- OpenFreeMap remains a no-SLA public dependency with prior glyph fallback risk; future self-host PMTiles remains a separately scoped option.
- The app has no built or deployed Arizona Valhalla service in this workspace, so routing remains in documented unconfigured mode unless `VALHALLA_URL` is provided.
- Moderate npm audit findings remain unresolved because the available forced fix is breaking and outside scope.

Recommended next move for the consuming surface:

- Run fresh-context audit against the changed files, ticket, packet output, and `evidence:20260512-production-deployment-hardening-validation`. If audit clears, the ticket can be considered for closure with residual risks explicitly retained; if audit finds gaps, respond through a bounded follow-up rather than closing now.
