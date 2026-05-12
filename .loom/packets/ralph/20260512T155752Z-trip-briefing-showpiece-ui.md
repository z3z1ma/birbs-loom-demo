ID: packet:20260512T155752Z-trip-briefing-showpiece-ui
Type: Packet
Status: consumed
Created: 2026-05-12 15:57 UTC
Updated: 2026-05-12 16:15 UTC
Target: ticket:20260511-trip-briefing-showpiece-ui
Packet Kind: Ralph
Mode: execution
Context Style: live-reference
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - high-ambition responsive UI with interactive map controls and browser evidence.
Verification Posture: observation-first
Change Class: frontend showpiece UI implementation

## Mission

Implement the bounded showpiece expedition-planner trip briefing UI for `ticket:20260511-trip-briefing-showpiece-ui`, then gather validation evidence and leave the ticket in `review` if implementation appears complete. The result should read as a distinctive map command center for planning one Sonoita Creek birding outing, not a generic analytics/admin dashboard.

Do not close the ticket. Closure requires a later fresh-context audit or acceptance review.

## Source Snapshot

Preflight found `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository; `git status --short` failed with `fatal: not a git repository (or any of the parent directories): .git`. Source safety is by this packet's explicit write scope.

Prerequisites are closed:

- `ticket:20260511-trip-briefing-data-foundation`
- `ticket:20260511-self-host-routing-infrastructure`
- `ticket:20260511-full-expedition-map-layers`

Current app state before this packet: normalized GBIF/NOAA analytics load on default query; Expedition Radar MapLibre/OpenFreeMap map layer set exists; current map supports click-to-select and coordinate fallback but not yet drag-pin, optional geolocation, or final showpiece composition/polished state coverage.

## Read Scope

Read current versions of:

- `.loom/tickets/20260511-trip-briefing-showpiece-ui.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/bird-analytics-mvp.md`
- `.loom/specs/trip-briefing-experience.md`
- `.loom/specs/map-command-center.md`
- `.loom/specs/launch-quality.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/regional-valhalla-routing.md`
- `.loom/tickets/20260511-full-expedition-map-layers.md`
- `.loom/evidence/20260512-full-expedition-map-layers-validation.md`
- `app/page.tsx`
- `app/layout.tsx`
- `app/globals.css`
- `components/dashboard.tsx`
- `components/expedition-map.tsx`
- `components/bar-list.tsx`
- `app/api/analytics/route.ts`
- `app/api/routing/route.ts`
- `lib/analytics.ts`
- `lib/query.ts`
- `lib/types.ts`
- `lib/routing.ts`
- `package.json`

Read other project files only if needed to complete this packet without widening scope.

## Write Scope

You may change only:

- `components/dashboard.tsx`
- `components/expedition-map.tsx`
- `components/bar-list.tsx` if accessibility/readability improvements are needed
- `app/globals.css`
- `app/layout.tsx` only if metadata/body semantics need a small update
- `.loom/tickets/20260511-trip-briefing-showpiece-ui.md`
- `.loom/evidence/20260512-trip-briefing-showpiece-ui-validation.md`
- `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/`
- this packet's `Status`, `Updated`, and `## Worker Output` sections

Do not edit dependencies, package manifests, lockfiles, API source contracts, specs, plan, research, prior evidence, prior tickets, or audit records unless you return `blocked` explaining why scope must change.

## Implementation Scope

Implement the ticket acceptance criteria:

- Recompose the page so the default experience reads as an expedition map command center, not a generic analytics dashboard.
- Clearly present selected location/date window, likely/top species, seasonality, NOAA weather/daylight context, source caveats, and recent records around the map-dominant command center.
- Preserve MapLibre/OpenFreeMap strategy with visible attribution/caveats, configurable style URL, and no-SLA honesty.
- Add the missing hybrid point-selection pieces: drag-pin behavior, optional browser geolocation, and coordinate field fallback/precision controls that stay synchronized with selected point and briefing query.
- Design loading, invalid input, empty results, GBIF failure, NOAA failure, and partial-success states as visible/actionable UI states where feasible without changing API contracts.
- Improve desktop and mobile polish, hierarchy, focus states, labels, semantic headings, contrast, and table/chart text for in-scope UI.
- Keep residual risks explicit: live Arizona Valhalla route remains unverified, OpenFreeMap no-SLA/glyph warnings remain possible, formal screen-reader audit may remain unperformed unless you actually run one.

## Boundaries And Non-goals

Do not add:

- new public data sources
- site comparison
- target-species workflow
- persistence
- user accounts
- telemetry
- paid/credentialed services
- geocoding or place search
- turn-by-turn routing or trail guidance
- live radar
- deployment-specific configuration

Do not claim GBIF occurrences represent population abundance. Do not claim routing is official navigation or safety guidance.

## Evidence Expectations

Gather and preserve evidence proportional to the closure claim:

- Run `npm run lint`, `npm run typecheck`, and `npm run build`.
- Run browser runtime observation against a built app or dev server for representative desktop and mobile widths.
- Record screenshots or structured observations under `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/`.
- Include console and network observations, especially `/api/analytics`, `/api/routing`, map style/tile behavior, and any relevant warnings.
- Probe at least one interactive control path for point-selection synchronization, such as map click, drag pin, geolocation unavailable/available handling, coordinate field precision controls, or query submit.
- If any expected state cannot be forced safely in this run, record it honestly as not verified or as source-inspected only.

Create or update `.loom/evidence/20260512-trip-briefing-showpiece-ui-validation.md` with command results, browser observations, acceptance coverage, not-verified items, residual risks, and artifact paths.

## Ticket Update Expectations

Update `.loom/tickets/20260511-trip-briefing-showpiece-ui.md` while working:

- Keep `Status: active` during implementation.
- Move to `Status: review` if the implementation and evidence appear complete and the next honest move is fresh-context audit/acceptance review.
- Update `Updated:`.
- Add related evidence and this packet if missing.
- Update Current State with a truthful summary.
- Append concise journal entries for packet launch, implementation/evidence, and review state.

## Stop Conditions

Return `blocked` or `escalate` if:

- The ticket or linked specs conflict materially.
- The desired showpiece UI requires a new operator visual decision beyond the already selected expedition planner, map command center, and Expedition Radar direction.
- Implementation would require write scope outside this packet.
- Browser evidence cannot be gathered and cannot be recorded as a concrete blocker.
- API behavior must change to satisfy acceptance.
- A secret, credential, paid service, geocoding dependency, user account, telemetry, or deployment-specific choice appears necessary.

## Worker Output

Fill this section before returning and set `Status: consumed` if output is recorded.

Use this structure:

- Outcome: `continue` - implementation and packet-scoped evidence are complete enough for fresh-context audit/acceptance review; ticket was moved to `review` and not closed.
- Files changed:
  - `components/dashboard.tsx`
  - `components/expedition-map.tsx`
  - `app/globals.css`
- Records changed:
  - `.loom/tickets/20260511-trip-briefing-showpiece-ui.md`
  - `.loom/evidence/20260512-trip-briefing-showpiece-ui-validation.md`
  - `.loom/packets/ralph/20260512T155752Z-trip-briefing-showpiece-ui.md`
- Evidence gathered:
  - `npm run lint` passed.
  - `npm run typecheck` passed.
  - `npm run build` passed.
  - Desktop and mobile production browser observations and screenshots recorded under `.loom/evidence/artifacts/20260512-trip-briefing-showpiece-ui/`.
  - Console/network observations recorded for `/api/analytics`, `/api/routing`, OpenFreeMap style/tile/font requests, geolocation blocking, and known routing/OpenFreeMap warnings.
  - Interaction probe recorded map click and drag-pin coordinate synchronization plus coordinate precision/geolocation-failure handling.
- Acceptance coverage:
  - Default experience now reads as an expedition-planner map command center.
  - Selected point/date window, likely/top species, seasonality, NOAA weather/daylight context, source posture, caveats, and recent records are composed around the map.
  - MapLibre/OpenFreeMap attribution, configurable style URL, and no-SLA caveats remain visible.
  - Click-to-select, drag-pin, browser geolocation failure handling, and coordinate field precision controls are implemented and synchronized.
  - Loading, invalid input, empty result, partial source, source failure, geolocation failure, and route-unconfigured UI states are represented without API contract changes.
  - Desktop/mobile layout and focus/label/heading polish improved.
- Not verified:
  - Successful browser geolocation, because headless Chrome reported geolocation blocked by document permissions policy; failure path was verified.
  - Live Arizona Valhalla route, because `VALHALLA_URL` is not configured and no local graph exists.
  - Formal screen-reader/accessibility-tree audit.
  - Forced browser reproductions for GBIF failure, NOAA failure, and empty GBIF result states; those were source-inspected and recorded as not forced.
- Blockers, risks, or assumptions:
  - No blocker for review.
  - Residual risks remain OpenFreeMap no-SLA/glyph warnings, no live Valhalla graph, no formal screen-reader audit, geolocation success unverified in headless browser, and npm vulnerability remediation outside this packet.
- Recommended next move:
  - Run fresh-context audit or operator acceptance review for `ticket:20260511-trip-briefing-showpiece-ui`; close only if the review accepts the implementation and evidence.
