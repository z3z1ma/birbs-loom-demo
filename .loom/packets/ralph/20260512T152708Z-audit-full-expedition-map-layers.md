ID: packet:20260512T152708Z-audit-full-expedition-map-layers
Type: Packet
Status: consumed
Created: 2026-05-12 15:27 UTC
Updated: 2026-05-12 15:29 UTC
Target: ticket:20260511-full-expedition-map-layers
Packet Kind: Ralph
Mode: review
Context Style: live-reference
Worker: subagent
Branch: none - `/Users/alexanderbutler/code_projects/personal/birbs` is not a Git repository.
Worktree: /Users/alexanderbutler/code_projects/personal/birbs
Risk: medium - audit gates closure of browser map layer implementation.
Review Lens: claim and evidence, scope, acceptance, implementation, frontend UI, browser evidence, accessibility, dependency and tooling, security and trust boundary, surface boundary
Change Class: fresh-context audit

## Mission

Perform a fresh-context adversarial audit of `ticket:20260511-full-expedition-map-layers` after the Expedition Radar MapLibre/OpenFreeMap implementation and browser evidence. Challenge whether the ticket is ready for closure, what findings or residual risks exist, and whether evidence supports `ACC-001` through `ACC-007` without overclaiming final showpiece UI or live routing.

Do not change source code or records outside this packet. Return findings and a bounded verdict for the parent to record in `.loom/audit/` and consume in the ticket.

## Review Questions

- Are `ACC-001` through `ACC-007` satisfied by the current source and `evidence:20260512-full-expedition-map-layers-validation`?
- Does the implementation stay inside map-layer scope and avoid final showpiece UI, turn-by-turn routing, trail guidance, live radar, paid/credentialed services, offline maps, geocoding, accounts, persistence, and telemetry?
- Does the MapLibre/OpenFreeMap integration preserve configurable style URL, visible attribution/caveats, and no-SLA honesty?
- Are GBIF occurrence layers represented without abundance/population overclaiming?
- Are NOAA daylight/weather and route-unconfigured planning cues useful and not overclaimed?
- Is `ACC-006` satisfied by responsive desktop/mobile evidence and keyboard-accessible fallback controls, or does the missing formal accessibility tree/screen-reader audit block closure?
- Do OpenFreeMap font 404/glyph fallback warnings materially undermine closure?
- Are dependencies/tooling additions (`maplibre-gl`, `playwright-core`) appropriate for this slice?

## Read Scope

Read current versions of:

- `.loom/tickets/20260511-full-expedition-map-layers.md`
- `.loom/evidence/20260512-full-expedition-map-layers-validation.md`
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/browser-observations.json`
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/desktop-map.png`
- `.loom/evidence/artifacts/20260512-full-expedition-map-layers/mobile-map.png`
- `.loom/packets/ralph/20260512T145001Z-full-expedition-map-layers.md`
- `.loom/plans/20260511-bird-analytics-production-app.md`
- `.loom/specs/map-command-center.md`
- `.loom/specs/public-bird-weather-data.md`
- `.loom/specs/regional-valhalla-routing.md`
- `.loom/specs/trip-briefing-experience.md`
- `.loom/specs/launch-quality.md`
- `.loom/research/20260511-map-first-no-credential.md`
- `package.json`
- `app/layout.tsx`
- `app/globals.css`
- `components/dashboard.tsx`
- `components/expedition-map.tsx`
- `lib/analytics.ts`
- `lib/types.ts`
- `lib/routing.ts`

You may run read-only search/inspection commands if needed. Do not run commands that intentionally mutate source, records, generated output, lockfiles, dependencies, or build artifacts.

## Write Scope

Only this packet file's `Status`, `Updated`, and `## Worker Output` sections may be changed.

Do not edit source files, tickets, evidence, specs, plan, research, audit records, package manifests, generated files, or dependency directories.

## Expected Output

Fill `## Worker Output`, set `Status: consumed`, and return the same content through the launch transport.

Use this structure:

- Outcome: `stop`, `blocked`, or `escalate`.
- Context inspected: concise list.
- Findings: `FIND-001`, `FIND-002`, etc., or `None - no material findings within audited scope`.
- Verdict: one of `clear`, `concerns`, `changes-needed`, or `inconclusive`, with prose explaining the limit.
- Required follow-up before closure: concrete actions or `None beyond ticket-owned closure update`.
- Residual risk: what remains unverified or intentionally out of scope.

## Stop Conditions

Return `blocked` or `escalate` if:

- Required records, source files, or evidence artifacts are missing.
- The current source state appears stale relative to evidence in a way you cannot inspect.
- You cannot provide fresh-context judgment without mutating files outside the write scope.
- The audit reveals product/design ambiguity requiring operator input before closure.

## Worker Output

- Outcome: stop
- Context inspected: `.loom/tickets/20260511-full-expedition-map-layers.md`; `.loom/evidence/20260512-full-expedition-map-layers-validation.md`; `.loom/evidence/artifacts/20260512-full-expedition-map-layers/browser-observations.json`; desktop and mobile screenshots; implementation packet `packet:20260512T145001Z-full-expedition-map-layers`; parent plan; map, public data, routing, trip briefing, and launch quality specs; map-source research; `package.json`; `app/layout.tsx`; `app/globals.css`; `components/dashboard.tsx`; `components/expedition-map.tsx`; `lib/analytics.ts`; `lib/types.ts`; `lib/routing.ts`; and read-only inspection of `app/api/routing/route.ts` for the route-unconfigured UI claim.
- Findings: None - no material findings within audited scope.
- Verdict: clear. The current source and recorded evidence support `ACC-001` through `ACC-007` for this bounded map-layer ticket. The implementation renders the selected point, radius/boundary, clustered GBIF occurrence evidence, top-species/recency styling, NOAA daylight/weather cue, and route-unconfigured planning state while preserving visible caveats. It stays out of final showpiece UI, turn-by-turn/trail guidance, live radar, paid or credentialed map services, geocoding, accounts, persistence, telemetry, and live Valhalla claims. The OpenFreeMap style URL is configurable and caveated as no-SLA; the font 404/glyph fallback warnings are recorded and do not materially undermine closure because browser evidence shows the map and layer UI rendered in both desktop and mobile viewports.
- Required follow-up before closure: None beyond ticket-owned closure update. The closure note should avoid overclaiming formal screen-reader/a11y-tree verification, live routing, final showpiece UI, or production deployment readiness.
- Residual risk: No formal accessibility tree or screen-reader audit was performed; the closure claim should rely on responsive desktop/mobile evidence plus labeled coordinate fields as keyboard-accessible fallback controls. Live Arizona Valhalla routing remains unverified because `VALHALLA_URL` and an Arizona graph are absent. OpenFreeMap remains an external public no-SLA dependency, and the observed font fallback 404/warnings may still need later hardening if they affect visual polish. The existing npm moderate vulnerabilities were not remediated in this ticket.
