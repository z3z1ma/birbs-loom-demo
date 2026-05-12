ID: plan:20260511-bird-analytics-production-app
Type: Plan
Status: completed
Created: 2026-05-11
Updated: 2026-05-12
Risk: medium - the plan coordinates a new production web app, external public APIs, source normalization, UI analytics, and deployment hardening.

## Summary

This plan decomposes the bird analytics production web app into bounded execution units. The selected MVP direction is an Arizona expedition-planning field-intelligence product for birders planning one outing from a map command center. The route is now spec-owned by focused behavior contracts and sequenced through data foundation, regional Valhalla routing, full expedition map layers, showpiece UI, source hardening, analytics depth, and deployment hardening.

## Related Records

- `research:20260511-no-credential-bird-data` - defines the first usable public data sources and rejected credentialed paths.
- `research:20260511-map-first-no-credential` - compares no-credential map-first picker strategies.
- `research:20260511-routing-trails-no-credential` - compares no-credential routing/trail strategies and production constraints.
- `spec:bird-analytics-mvp` - umbrella product identity and routing spec.
- `spec:public-bird-weather-data` - public GBIF/NOAA data behavior.
- `spec:trip-briefing-experience` - expedition-planning trip briefing workflow.
- `spec:map-command-center` - map-first picker, OpenFreeMap, and map layer behavior.
- `spec:regional-valhalla-routing` - Arizona self-hosted Valhalla behavior.
- `spec:launch-quality` - showpiece launch and evidence quality bar.
- `ticket:20260511-credential-free-analytics-slice` - cancelled broad predecessor; preserved for provenance.
- `ticket:20260511-trip-briefing-data-foundation` - server-side source and analytics foundation.
- `ticket:20260511-self-host-routing-infrastructure` - self-host routing/trail infrastructure strategy and integration boundary.
- `ticket:20260511-full-expedition-map-layers` - bounded full expedition map layer set.
- `ticket:20260511-trip-briefing-showpiece-ui` - showpiece expedition-planner UI.
- `ticket:20260511-source-normalization-tests` - follow-up data boundary hardening.
- `ticket:20260511-advanced-analytics-filters` - follow-up analytics and filtering depth.
- `ticket:20260511-production-deployment-hardening` - follow-up deployment and operational readiness.

## Strategy

Start with the data foundation, then self-host routing infrastructure, then the full expedition map layer set, then the showpiece UI. This split keeps source/API risk, routing infrastructure risk, map visualization scope, and subjective visual quality separate while still driving toward one trip-briefing launch experience. The data foundation should create a runnable app, server-side public API integrations, and normalized analytics. The routing infrastructure ticket should select and bound the self-hosted routing/trail service. The map layer ticket should implement the bird/weather/daylight/routing/trail layers. The showpiece UI should then compose the map command center and briefing panels into the operator-selected expedition planner experience.

After the data foundation and showpiece UI exist, harden the normalization boundary with focused tests and fixtures so later analytics do not depend on raw upstream response quirks. Then deepen analytics and filters. Deployment hardening comes after the app behavior and data contracts are concrete enough to validate.

Replan if GBIF or NOAA cannot be reliably queried without credentials, if the chosen framework cannot support server-side User-Agent and caching requirements, or if the operator changes the product direction toward private user data or eBird integration.

## Execution Units

1. `ticket:20260511-trip-briefing-data-foundation` produces the source and analytics foundation. Scope includes project scaffolding, server-side GBIF and NOAA integrations, input validation, normalized records, analytics summary, source caveats, and documented commands. Validation should include install/build checks and at least one default-query data response verification. Stop if source access contradicts `research:20260511-no-credential-bird-data`.

2. `ticket:20260511-self-host-routing-infrastructure` selects and bounds the routing/trail service. Scope includes routing engine choice, geographic scope, local/prod deployment expectations, data build/update path, operational risks, and an app integration boundary. Stop if the geographic or infrastructure scope becomes full-planet, paid, or credentialed without operator approval.

3. `ticket:20260511-full-expedition-map-layers` produces the bounded map layer set. Scope includes selected point, radius, GBIF observation points or clusters, top-species/recency highlighting, weather/daylight cues, self-hosted route/trail context, legends, caveats, and browser evidence. Stop if layer scope would require live radar, paid services, credentialed sources, or broader routing data than the routing infrastructure ticket selected.

4. `ticket:20260511-trip-briefing-showpiece-ui` produces the operator-selected showpiece expedition-planner experience. Scope includes the trip briefing UI, responsive layout, loading/empty/error/partial states, copy, and browser evidence. Validation should include desktop and mobile runtime observations before closure. Stop if design direction needs operator input beyond the recorded quality bar.

5. `ticket:20260511-source-normalization-tests` hardens source adapters after the data foundation reveals the exact response shapes in code. Scope includes fixtures, unit tests, error mapping, and normalization edge cases. Validation should be automated tests over representative GBIF/NOAA payloads. Stop if upstream source fields are too unstable for the current contract.

6. `ticket:20260511-advanced-analytics-filters` expands analytical depth without changing the source contract. Scope includes additional filters, seasonal/species trend views, basis-of-record/source mix exploration, and exportable table state. Validation should include UI behavior checks and analytics calculation tests.

7. `ticket:20260511-production-deployment-hardening` prepares the app for real deployment. Scope includes environment docs, deployment target configuration, security headers where framework-appropriate, caching policy review, monitoring/error-reporting recommendations without adding secret-dependent services by default, and a release checklist. Validation should include a production build and deployment-readiness review.

## Milestones

- Data foundation exists when `ticket:20260511-trip-briefing-data-foundation` returns normalized GBIF plus NOAA trip-briefing data locally.
- Self-host routing foundation exists when `ticket:20260511-self-host-routing-infrastructure` selects and verifies or blocks a bounded route/trail service path.
- Full expedition map exists when `ticket:20260511-full-expedition-map-layers` renders bounded bird/weather/daylight/planning layers with browser evidence.
- Showpiece trip briefing exists when `ticket:20260511-trip-briefing-showpiece-ui` renders the operator-selected expedition planner experience with browser evidence.
- Trustworthy data boundary exists when `ticket:20260511-source-normalization-tests` covers representative source response and failure cases.
- Analyst-ready MVP exists when `ticket:20260511-advanced-analytics-filters` provides useful filters and trend views beyond summary counts.
- Production readiness exists when `ticket:20260511-production-deployment-hardening` validates build, deployment, configuration, and operational checklist.

## Current State

Completed. The original broad implementation ticket is cancelled, and every bounded execution unit in this plan is closed with evidence and fresh-context audit or re-audit where needed: data foundation, self-host routing infrastructure, full expedition map layers, showpiece UI, source normalization tests, advanced analytics filters, and production deployment hardening. The resulting app is a Node-compatible no-credential Arizona expedition-planning field-intelligence MVP with GBIF/NOAA server-side data, MapLibre/OpenFreeMap map command center, Arizona Valhalla server-boundary routing posture, analytics filters, deployment documentation, cache/error/security-header posture, and release checklist. This completes the plan's bounded build/deployment-hardening strategy; it does not claim a live production launch. Explicit residual launch risks remain around no selected/deployed production host, no live Arizona Valhalla graph or route-ok proof, OpenFreeMap no-SLA/glyph warnings, no formal accessibility-tree audit, no post-policy successful browser geolocation runtime recheck, browser-forced upstream failure/empty states still only partially evidenced, mocked normalization tests not proving exhaustive live upstream variants, analytics limited to loaded GBIF records, and unresolved moderate `npm audit` findings.

## Journal

- 2026-05-11: Created plan, source research, MVP spec, and child tickets. Started the first vertical implementation ticket.
- 2026-05-11: Paused implementation after operator feedback that Loom design work must involve them before code direction is locked.
- 2026-05-11: Operator selected the field intelligence MVP direction.
- 2026-05-11: Operator selected expedition planner as the visual and interaction direction.
- 2026-05-11: Operator selected trip briefing as the first implementation slice.
- 2026-05-11: Operator selected production polish plus showpiece launch quality and authorized splitting the work. Cancelled the broad first ticket and created narrower data-foundation and showpiece-UI tickets.
- 2026-05-11: Operator chose more shaping instead of approving the revised route; implementation remains paused.
- 2026-05-11: Operator selected user workflow as the next shaping area, then selected planning-oriented workflow and map-first picker. Map strategy research is now required before route approval.
- 2026-05-11: Completed `research:20260511-map-first-no-credential`; map strategy selection is the next shaping decision.
- 2026-05-11: Operator selected OpenFreeMap launch as the first map strategy.
- 2026-05-11: Operator selected hybrid map point-selection controls.
- 2026-05-11: Operator selected map command center as the briefing structure.
- 2026-05-11: Operator selected planning layers as the map overlay direction; exact first-launch layer set still needs shaping.
- 2026-05-11: Operator selected full expedition map as the first-launch map layer ambition; created a separate bounded map-layers ticket.
- 2026-05-11: Operator selected routing/trails as part of the first-launch full expedition map; routing/trail source research is now required.
- 2026-05-11: Completed `research:20260511-routing-trails-no-credential`; next decision is true self-hosted routing versus bounded trail/context overlays.
- 2026-05-11: Operator selected self-host routing; created a routing infrastructure ticket and inserted it before full expedition map layers.
- 2026-05-11: Operator selected regional Valhalla as the first self-hosted routing path.
- 2026-05-11: Operator selected Arizona as the first Valhalla routing region.
- 2026-05-11: Operator selected the Patagonia area as the default Arizona expedition briefing area.
- 2026-05-11: Operator selected Sonoita Creek Preserve as the exact default Patagonia-area anchor.
- 2026-05-11: Split the overloaded MVP spec into focused owner specs after operator identified that the graph had too much behavior in one spec.
- 2026-05-11: Operator accepted the corrected spec graph.
- 2026-05-11: Operator instructed implementation to continue with Ralph packets, evidence, and Loom audits; data-foundation execution resumed as the next bounded slice.
- 2026-05-12: Closed `ticket:20260511-trip-briefing-data-foundation` after implementation packet, validation evidence, and fresh-context audit. Next planned execution unit is self-host routing infrastructure.
- 2026-05-12: Closed `ticket:20260511-self-host-routing-infrastructure` after source-driven implementation packet, validation evidence, parent boundary fix, and fresh-context audit. Live Arizona Valhalla graph build/route verification remains an explicit residual risk for later infrastructure work.
- 2026-05-12: Operator selected `Expedition Radar`; closed `ticket:20260511-full-expedition-map-layers` after MapLibre/OpenFreeMap implementation packet, desktop/mobile browser evidence, and fresh-context audit. Next planned execution unit is showpiece trip briefing UI.
- 2026-05-12: Closed `ticket:20260511-trip-briefing-showpiece-ui` after showpiece UI implementation packet, desktop/mobile/interaction evidence, parent verification, and fresh-context audit. Next planned execution unit is source normalization tests.
- 2026-05-12: Closed `ticket:20260511-source-normalization-tests` after test-first implementation packet, red/green/validation evidence, initial audit finding `FIND-001`, fixture fix, and clear re-audit. Next planned execution unit is advanced analytics filters.
- 2026-05-12: Closed `ticket:20260511-advanced-analytics-filters` after analytics implementation packet, automated/browser evidence, parent verification, and fresh-context audit. Next planned execution unit is production deployment hardening.
- 2026-05-12: Closed `ticket:20260511-production-deployment-hardening` after implementation packet, validation evidence, initial audit finding `FIND-001`, targeted cache-policy fix, and clear re-audit. All child execution units are now resolved; marked the plan completed while retaining residual launch risks.
- 2026-05-12: Retrospective promoted `knowledge:api-cache-source-error-posture` so future API/deployment hardening work can retrieve the source-status cache trap without rereading the audit thread.
