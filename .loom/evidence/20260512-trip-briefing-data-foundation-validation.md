ID: evidence:20260512-trip-briefing-data-foundation-validation
Type: Evidence Observation
Status: recorded
Created: 2026-05-12
Updated: 2026-05-12 06:45 UTC
Observed: 2026-05-12 06:45 UTC
Supports: ticket:20260511-trip-briefing-data-foundation

## Summary

Validation evidence for the trip briefing data-foundation implementation. The app installs, lints, typechecks, builds, rejects invalid query input, and returns a live default Sonoita Creek Preserve analytics response from server-side GBIF and NOAA integrations.

## Commands Observed

- `npm install` completed successfully, added 342 packages, audited 343 packages, and produced `package-lock.json`. npm reported 2 moderate severity dependency vulnerabilities and suggested `npm audit fix --force`; no remediation was run in this packet because that could introduce unrelated breaking changes.
- `npm run lint` passed after the ESLint flat config was switched to the Next 16 flat exports.
- `npm run typecheck` passed.
- `npm run build` passed with Next.js 16.2.6. Routes observed: `/` static, `/_not-found` static, `/api/analytics` dynamic.

## Live Default Query Observation

Started the built app with `npm run start -- --port 3000` and requested `http://localhost:3000/api/analytics`.

Observed response summary:

```json
{
  "status": "HTTP/1.1 200 OK",
  "query": {
    "latitude": 31.528,
    "longitude": -110.7754,
    "radiusKm": 25,
    "from": "2026-02-11",
    "to": "2026-05-12",
    "limit": 180
  },
  "gbif": {
    "recordsLoaded": 180,
    "totalMatched": 1640,
    "speciesRichness": 82
  },
  "noaa": {
    "relativeLocation": "Patagonia, AZ",
    "hasForecast": true,
    "warning": null
  },
  "warnings": []
}
```

Source statuses in the response were `GBIF: ok`, `NOAA Weather.gov: ok`, and `iNaturalist: planned`. The GBIF source URL included `classKey=212`, `hasCoordinate=true`, a coordinate-bounded `geometry` polygon around the default anchor, `eventDate=2026-02-11,2026-05-12`, and `limit=180`.

## Invalid Query Observation

Started the built app with `npm run start -- --port 3000` and requested `http://localhost:3000/api/analytics?lat=999&lon=-110.7754&radiusKm=999&from=2026-05-12&to=2026-02-11&limit=9999`.

Observed response summary:

```json
{
  "status": "HTTP/1.1 400 Bad Request",
  "errors": [
    "Latitude must be between -90 and 90.",
    "Radius must be between 1 and 100 km.",
    "Result limit must be between 25 and 300.",
    "From date must be before or equal to the to date."
  ]
}
```

## Not Verified

- Browser visual polish, desktop/mobile runtime observation, map layers, routing/trails, launch readiness, accounts, persistence, telemetry, paid services, and credentialed sources were not verified by this data-foundation packet.
- No automated source-normalization fixture tests were added; that remains owned by `ticket:20260511-source-normalization-tests`.

## Residual Risks

- npm reported 2 moderate severity dependency vulnerabilities after install. The exact audit remediation was not applied during this packet because `npm audit fix --force` can introduce breaking dependency changes outside the data-foundation scope.
- The default coordinate uses the packet-captured Nominatim/OpenStreetMap visitor center result as the practical expedition anchor and rounds it in app defaults to 4 decimal places.
