ID: packet:20260512T063638Z-trip-briefing-data-foundation
Type: Packet
Status: consumed
Created: 2026-05-12 06:36 UTC
Updated: 2026-05-12 06:45 UTC
Target: ticket:20260511-trip-briefing-data-foundation
Packet Kind: Ralph
Mode: execution
Context Style: hybrid
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - source/API foundation affects later UI and map tickets.
Verification Posture: observation-first
Change Class: data-foundation implementation

## Mission

Complete the bounded data-foundation slice for `ticket:20260511-trip-briefing-data-foundation` without implementing final showpiece UI, map layers, routing infrastructure, accounts, persistence, telemetry, paid services, or credentialed sources.

This run should leave the repository with a runnable typed Next.js app foundation, server-side GBIF and NOAA integrations, validated query inputs, normalized analytics data, visible source status/caveats, Sonoita Creek Preserve default configuration, documented commands, validation evidence, and updated ticket/packet state.

## Context To Trust

Read these live references before changing source files:

- `.loom/tickets/20260511-trip-briefing-data-foundation.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/bird-analytics-mvp.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/trip-briefing-experience.md`
- `.loom/specs/launch-quality.md`
- `.loom/research/20260511-no-credential-bird-data.md`
- `.loom/knowledge/operator-preference-design-involvement.md`

Critical source snapshot from packet compilation:

- `git status --short` cannot run because this workspace is not a Git repository.
- Provisional code exists and currently defaults to Cape May, New Jersey in `lib/query.ts` and `components/dashboard.tsx`.
- Existing server route already calls GBIF and NOAA through `app/api/analytics/route.ts`, `lib/gbif.ts`, `lib/noaa.ts`, `lib/query.ts`, `lib/analytics.ts`, and `lib/types.ts`.
- Existing `README.md` documents commands but still references the cancelled broad ticket in Loom Records.
- Nominatim/OpenStreetMap result fetched 2026-05-12 returned `Patagonia-Sonoita Creek Preserve Visitor Center` at latitude `31.5279879`, longitude `-110.7754152`, and the preserve relation centroid at latitude `31.5354101`, longitude `-110.7628887`. Use the visitor center coordinate as the practical default expedition anchor unless live source inspection shows a better sourced coordinate; document the source and assumption if used.

## Read Scope

The worker may read:

- All files under `/Users/alexanderbutler/code_projects/personal/birbs` needed to understand this ticket.
- Public source documentation or public API responses needed to verify GBIF, NOAA, or the Sonoita Creek Preserve coordinate.

## Write Scope

The worker may change only:

- `package.json`, `package-lock.json`, and framework/config files needed for install/build/typecheck/lint in this app.
- `README.md`.
- `app/**`, `components/**`, and `lib/**` files needed for the data foundation and a minimal exercise UI.
- `.loom/tickets/20260511-trip-briefing-data-foundation.md`.
- `.loom/evidence/**` records/artifacts needed for validation observations.
- This packet file's `Status`, `Updated`, and `## Worker Output` sections.

Do not edit specs, plan, research, constitution, knowledge, unrelated tickets, routing/map/showpiece implementation files beyond minimal data-foundation exercise UI, or anything outside this workspace.

## Acceptance Focus

Check the ticket acceptance criteria directly:

- `ACC-001`: install and local run commands are documented.
- `ACC-002`: endpoint validates latitude, longitude, radius, date range, and result limit before upstream calls where practical.
- `ACC-003`: endpoint retrieves GBIF bird occurrences with `classKey=212`, coordinate/date constraints, normalized records, and trip-briefing analytics.
- `ACC-004`: endpoint retrieves NOAA Weather.gov point/forecast context server-side with identifying User-Agent and weather/daylight context or warnings.
- `ACC-005`: response exposes source statuses, caveats, partial failures, and fields for later UI without raw upstream payloads.
- `ACC-006`: run `npm run lint`, `npm run typecheck`, and `npm run build`, or record a concrete blocker.
- `ACC-007`: default query/config aligns to Sonoita Creek Preserve in Arizona with exact coordinates sourced or documented.

## Verification Expectations

Use observation-first verification:

- Run `npm install` if dependencies are not installed.
- Run `npm run lint`.
- Run `npm run typecheck`.
- Run `npm run build`.
- Verify at least one default-query data response or record exactly why live default-query verification could not be performed.
- Preserve validation observations in an evidence record under `.loom/evidence/`.

Do not claim browser polish, map layer, routing, or launch readiness from this packet.

## Stop Conditions

Stop and return `blocked` or `escalate` if:

- The ticket no longer matches the plan/spec records.
- Implementation requires final showpiece UI, map command center, Valhalla routing, credentials, accounts, persistence, telemetry, or paid services.
- Public APIs cannot be queried without credentials in a way that satisfies the ticket.
- The exact default anchor requires an operator product choice rather than a low-risk documented implementation assumption.
- Install/build commands would perform destructive or secret-touching work.
- Verification cannot be gathered and the blocker is not narrow enough to record in evidence.

## Worker Output

Fill this before returning and set `Status: consumed` if output is recorded.

- Outcome: completed the bounded trip-briefing data foundation and moved `ticket:20260511-trip-briefing-data-foundation` to review.
- Files changed: `package-lock.json`, `tsconfig.json`, `eslint.config.mjs`, `README.md`, `app/layout.tsx`, `app/globals.css`, `components/dashboard.tsx`, `lib/query.ts`, `lib/noaa.ts`.
- Records changed: `.loom/tickets/20260511-trip-briefing-data-foundation.md`, `.loom/evidence/20260512-trip-briefing-data-foundation-validation.md`, `.loom/packets/ralph/20260512T063638Z-trip-briefing-data-foundation.md`.
- Evidence or validation output: `npm install` completed and generated `package-lock.json`; `npm run lint`, `npm run typecheck`, and `npm run build` passed; live default `/api/analytics` returned HTTP 200 with Sonoita Creek default query, 180 GBIF records loaded from 1,640 matched occurrences, 82 species richness, NOAA `Patagonia, AZ` forecast context, and ok source statuses; invalid query returned HTTP 400 with actionable validation errors.
- Not verified: browser visual polish, desktop/mobile runtime observation, map layers, routing/trails, launch readiness, accounts, persistence, telemetry, paid services, credentialed sources, and source-normalization fixture tests.
- Blockers, risks, or assumptions: no blocker. npm install reported 2 moderate dependency vulnerabilities; no broad audit fix was run. The default coordinate uses the packet-captured Nominatim/OpenStreetMap visitor center result as the practical expedition anchor, rounded to `31.5280, -110.7754` in app defaults.
- Recommended next move: run code/evidence review or fresh-context audit for `ticket:20260511-trip-briefing-data-foundation`; if accepted, close the data-foundation ticket and proceed to the next planned routing/map slice.
