ID: spec:trip-briefing-experience
Type: Spec
Status: active
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This spec owns the expedition-planning trip briefing workflow. The first launch helps a birder answer `How should I plan?` for one outing, using Sonoita Creek Preserve in the Patagonia, Arizona area as the default anchor.

## Requirements

REQ-001: The UI MUST present the product as an expedition planner for birders planning one outing, not a generic analytics dashboard.

REQ-002: The first slice MUST optimize for a coherent trip briefing rather than site comparison, private notebook behavior, or target-species exploration.

REQ-003: The briefing MUST help the user plan timing and field approach using location/date window, likely birds, seasonality, weather/daylight context, routing/trail context, recent records, and source caveats.

REQ-004: The default first-launch briefing MUST use Sonoita Creek Preserve in the Patagonia, Arizona area unless the user selects a different map point.

REQ-005: The briefing MUST keep public-source uncertainty visible while making it support field interpretation rather than dominate the experience.

## Scenarios

SCN-001: Given a first-time user opens the app, when no custom point has been selected, then the briefing opens on Sonoita Creek Preserve and presents a Patagonia-area expedition-planning story. Exercises REQ-001, REQ-003, REQ-004.

SCN-002: Given a birder changes the date window or selected point, when the briefing updates, then the planning guidance remains organized around one outing. Exercises REQ-002, REQ-003.

SCN-003: Given source caveats or partial failures exist, when the briefing renders, then the user can still understand how to plan while seeing uncertainty. Exercises REQ-003, REQ-005.

## Boundaries And Non-Goals

- No personal checklist storage in the first launch.
- No multi-site comparison in the first launch.
- No target-species search workflow in the first launch.

## Evidence Plan

- Browser observation should verify the first screen reads as a trip briefing centered on Sonoita Creek Preserve.
- Review copy and visual hierarchy for planning-oriented language, not dashboard/admin language.

## Open Questions

- Exact sourced coordinates for the Sonoita Creek Preserve default anchor must be selected during implementation.

## Related Records

- `spec:bird-analytics-mvp` - umbrella product spec.
- `spec:map-command-center` - owns the map-first interaction used by the briefing.
