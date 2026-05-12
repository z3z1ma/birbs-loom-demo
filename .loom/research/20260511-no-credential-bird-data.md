ID: research:20260511-no-credential-bird-data
Type: Research
Status: completed
Created: 2026-05-11
Updated: 2026-05-11

## Summary

This research identifies credential-free data sources that can support a production bird watching analytics web app. The recommended first version uses GBIF for broad bird occurrence analytics, iNaturalist as a later richer observation/photo source, and NOAA Weather.gov for location weather context through a server-side proxy that supplies an identifying User-Agent.

## Question

Which no-credential public data sources are suitable for the first production-ready bird watching analytics application, and what constraints should the implementation preserve?

## Scope

Covered sources:

- NOAA Weather.gov API for forecasts, observations, alerts, point metadata, and astronomical context.
- GBIF occurrence search for public biodiversity occurrence records filtered to birds.
- iNaturalist public observations API for research-grade bird observations.
- Xeno-canto direct API as a possible audio source.

Excluded sources:

- eBird API, because it requires an API key.
- NOAA Climate Data Online, because production usage typically requires a token and it is not needed for the first no-credential slice.
- Paid, credentialed, or bulk-download-only sources.

## Method And Sources

- NOAA Weather.gov API documentation, accessed 2026-05-11: https://www.weather.gov/documentation/services-web-api. It states that the API is open data, free to use, subject to reasonable rate limits, and requires an identifying User-Agent.
- NOAA Weather.gov sample request, accessed 2026-05-11: https://api.weather.gov/points/39.7456,-97.0892. The response included point metadata, forecast links, observation station links, timezone, radar station, and astronomical data.
- GBIF occurrence API documentation, accessed 2026-05-11: https://techdocs.gbif.org/en/openapi/v1/occurrence.
- GBIF sample request, accessed 2026-05-11: https://api.gbif.org/v1/occurrence/search?classKey=212&hasCoordinate=true&limit=1. The response returned Aves occurrences without credentials and included occurrence count, taxonomy, coordinates, date fields, licensing, datasets, issues, and media fields when available.
- iNaturalist sample request, accessed 2026-05-11: https://api.inaturalist.org/v1/observations?taxon_id=3&quality_grade=research&per_page=1. The response returned research-grade bird observations without credentials and confirmed `taxon_id=3` maps to Aves/Birds.
- Xeno-canto direct API attempts, accessed 2026-05-11, returned 404 or bot-protection pages for the tested documentation/API URLs. GBIF records can still include Xeno-canto-derived media through GBIF datasets.

## Findings

- NOAA Weather.gov is appropriate for current and forecast environmental context, not historical bird sightings. Its docs require a User-Agent and describe non-public rate limits, so app calls should go through server code with cache controls rather than direct browser fetches.
- GBIF is the strongest first bird analytics source because it exposes occurrence search without credentials, supports the Aves class key `212`, has coordinate/date filters, returns counts, and provides licensing/source metadata per record.
- GBIF occurrence results may include museum specimens, human observations, audio-derived datasets, and varying data quality. The app must expose source and quality caveats instead of implying every record is a casual birdwatching checklist.
- iNaturalist is useful for human observation analytics and media-rich records, but the app should use `taxon_id=3` for birds instead of `taxon_name=Aves`; name search can match unrelated common names such as bird-of-paradise plants.
- Xeno-canto direct integration should not be a first dependency because the direct API/doc paths were not reliable in this environment. Xeno-canto media can be explored later through GBIF records or rechecked separately.

## Tradeoffs

- GBIF first: broadest no-auth coverage and strong metadata, but mixed occurrence basis and quality require careful labeling.
- iNaturalist first: closer to modern community bird observations and photos, but public API shape is large and license/media constraints need more UI disclosure.
- NOAA first: useful contextual enrichment, but it does not provide bird sightings and should not be treated as the primary analytics corpus.

## Rejected Paths And Null Results

- eBird was not selected for the first version because it requires an API key, conflicting with the no-credential constraint.
- NOAA Climate Data Online was not selected for the first version because its token-based model conflicts with the no-credential constraint and Weather.gov already supports the initial weather context need.
- Xeno-canto direct API was not selected for the first version because tested URLs were not reliable enough to make it a production dependency today.

## Conclusions

The first production slice should use GBIF as the primary bird occurrence analytics source and NOAA Weather.gov as environmental context. iNaturalist should be treated as a planned secondary source once source disclosure, licensing, and normalization are implemented. All external API calls should be isolated behind server-side data access modules with validation, caching, timeouts, and user-facing source caveats.

## Recommendations

- Create a behavior spec for the bird analytics MVP that defines no-credential source expectations, analytics outputs, source disclosure, and failure states.
- Create a multi-ticket plan because the production app requires app scaffolding, data integration, analytics UI, and deployment hardening.
- Start with a vertical slice that proves a location-driven GBIF plus NOAA analytics dashboard before expanding data sources.

## Open Questions

- Whether the app should later support user-owned private checklists or remain public-data-only.
- Whether historical weather correlation is required; if so, a credential-free historical NOAA path needs separate research.
- Whether target deployment is Vercel, another Node host, or a static host with serverless functions.

## Related Records

- `spec:bird-analytics-mvp` - consumes this research as the behavior contract for the first app slice.
- `plan:20260511-bird-analytics-production-app` - consumes this research for source sequencing and integration risk.
