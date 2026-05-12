ID: packet:20260512T165134Z-advanced-analytics-filters
Type: Packet
Status: consumed
Created: 2026-05-12 16:51 UTC
Updated: 2026-05-12 17:35 UTC
Target: ticket:20260511-advanced-analytics-filters
Packet Kind: Ralph
Mode: execution
Context Style: live-reference
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - expands user-facing analytics and client filtering/grouping complexity.
Verification Posture: test-first
Change Class: analytics and UI filtering implementation

## Mission

Implement `ticket:20260511-advanced-analytics-filters` as a bounded expansion of the existing expedition-planner briefing. Add meaningful source-supported analytics filters/groupings and additional trend/distribution views without changing source contracts, adding target-species workflow, or weakening caveats. Gather automated and browser evidence, then leave the ticket in `review` if implementation appears complete. Do not close the ticket.

## Source Snapshot

Prerequisite `ticket:20260511-source-normalization-tests` is closed with test evidence and re-audit. The app currently has `npm test` via `tsx`, source normalization tests, showpiece UI, and baseline analytics for top species, monthly distribution, basis of record, source posture, caveats, and recent records. Existing response shapes expose loaded analytics summaries, `mapOccurrences`, and `recentObservations`; deeper grouping may require adding derived analytics fields from already loaded GBIF records, but must not add new upstream source dependencies or credentialed data.

## Read Scope

Read current versions of:

- `.loom/tickets/20260511-advanced-analytics-filters.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/bird-analytics-mvp.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/trip-briefing-experience.md`
- `.loom/specs/launch-quality.md`
- `package.json`
- `tests/source-normalization.test.ts`
- `lib/analytics.ts`
- `lib/types.ts`
- `lib/gbif.ts`
- `lib/query.ts`
- `app/api/analytics/route.ts`
- `components/dashboard.tsx`
- `components/bar-list.tsx`
- `app/globals.css`

Read other source files only if needed to keep implementation scoped and verified.

## Write Scope

You may change only:

- `lib/analytics.ts`
- `lib/types.ts`
- tests under `tests/`
- `components/dashboard.tsx`
- `components/bar-list.tsx` if needed for accessible chart/table behavior
- `app/globals.css`
- `.loom/tickets/20260511-advanced-analytics-filters.md`
- `.loom/evidence/20260512-advanced-analytics-filters-validation.md`
- `.loom/evidence/artifacts/20260512-advanced-analytics-filters/`
- this packet's `Status`, `Updated`, and `## Worker Output` sections

Do not change upstream fetch modules, API route contracts beyond returning additional derived fields, package manifests, lockfiles, specs, plan, previous tickets/evidence/audits, routing/map infrastructure, deployment config, or add new data sources.

## Implementation Scope

Satisfy the ticket acceptance while preserving the existing product direction:

- Add user-facing analytics grouping/filtering by at least two source-supported dimensions. Prefer planning/source-quality dimensions such as month/season, basis of record, dataset/source bucket, and issue/quality flags. Avoid creating a target-species search workflow.
- Add additional trend/distribution views beyond existing baseline cards, with visible empty and partial-data states.
- Cover analytics calculations with automated tests.
- Preserve visible GBIF occurrence caveats, source posture, validation behavior, no-abundance claims, and the expedition-planner map command center frame.
- Keep the UI responsive and accessible enough for representative desktop/mobile browser evidence.

Useful direction: derive additional distribution data server-side from the already loaded GBIF records, then let the client switch/group/filter the briefing detail panels without new upstream queries. If filtering recent records client-side, make clear that it filters the loaded sample, not all GBIF matches.

## Test-First Expectations

- Add or update analytics tests first so they fail for missing advanced distribution/filter behavior.
- Implement the smallest analytics/UI changes to pass.
- Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`.

## Browser Evidence Expectations

Record browser evidence under `.loom/evidence/artifacts/20260512-advanced-analytics-filters/`:

- Desktop and mobile screenshots or structured observations.
- Console/network observations for `/api/analytics` and any relevant runtime warnings.
- Interaction observation showing at least two grouping/filter controls changing visible analytics state.
- Note empty/partial states if source-inspected rather than forced in browser.

## Ticket Update Expectations

Update `.loom/tickets/20260511-advanced-analytics-filters.md`:

- Keep `Status: active` during implementation.
- Move to `Status: review` if implementation/evidence pass and audit/acceptance is next.
- Add this packet and evidence to Related Records.
- Update Current State and Journal concisely.

## Stop Conditions

Return `blocked` or `escalate` if:

- Meaningful filters require new source contracts, new API query parameters outside existing source support, or new upstream data sources.
- The work starts becoming a target-species workflow, site comparison, persistence, telemetry, deployment work, or paid/credentialed integration.
- The UI direction needs operator design input beyond the existing expedition planner/map command center/showpiece decisions.
- Tests or browser evidence cannot be gathered and cannot be recorded honestly.

## Worker Output

Fill this section before returning and set `Status: consumed` if output is recorded.

Use this structure:

- Outcome: `continue`.
- Files changed: `lib/analytics.ts`, `lib/types.ts`, `tests/analytics.test.ts`, `components/dashboard.tsx`, `app/globals.css`, plus evidence artifacts under `.loom/evidence/artifacts/20260512-advanced-analytics-filters/`.
- Records changed: `.loom/tickets/20260511-advanced-analytics-filters.md`, `.loom/evidence/20260512-advanced-analytics-filters-validation.md`, this packet.
- Evidence gathered: red `npm test` before implementation; green `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`; production browser screenshots/observations for desktop, mobile, grouping changes, recent-record filter changes, `/api/analytics` HTTP 200, route-unconfigured HTTP 503, and known OpenFreeMap glyph fallback warnings. A post-record lint rerun initially caught the `.loom` browser probe artifact; the artifact was made lint-neutral and final lint/typecheck reruns passed.
- Acceptance coverage: ACC-001 covered by season/month/basis/dataset/issue grouping and recent loaded-sample filters; ACC-002 covered by additional season/dataset/issue distributions and automated empty/partial state tests; ACC-003 covered by `tests/analytics.test.ts`; ACC-004 covered by preserved source posture/caveats and new loaded-sample caveat.
- Not verified: no formal accessibility-tree or screen-reader audit; live browser run did not force GBIF empty or missing-month/missing-dataset partial states; no live Arizona Valhalla route because local Valhalla remains unconfigured; no operator visual acceptance or fresh-context audit.
- Blockers, risks, or assumptions: no blockers. Analytics remain limited to the loaded GBIF result window, not every upstream match. OpenFreeMap no-SLA/glyph fallback warnings and route-unconfigured state remain known residual risks. Browser console also observed a MapLibre `Expected value to be of type number, but found null instead.` warning while the map and analytics UI rendered.
- Recommended next move: run fresh-context code/evidence audit for `ticket:20260511-advanced-analytics-filters`; if clear, close the ticket with the recorded evidence and then proceed to the next plan unit.
