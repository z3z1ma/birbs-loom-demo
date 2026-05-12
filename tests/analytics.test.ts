import assert from "node:assert/strict";
import test from "node:test";

import { buildOccurrenceAnalytics } from "../lib/analytics";
import { cacheHeadersForSourceStatuses, NO_STORE_CACHE_HEADERS, PUBLIC_API_CACHE_HEADERS } from "../lib/cache";
import type { BirdOccurrence } from "../lib/types";

test("occurrence analytics derive season, dataset, and issue distributions", () => {
  const analytics = buildOccurrenceAnalytics(
    [
      occurrence({ key: "1", month: 1, datasetKey: "dataset-a", issues: ["COORDINATE_ROUNDED"] }),
      occurrence({ key: "2", month: 2, datasetKey: "dataset-a", issues: [] }),
      occurrence({ key: "3", month: 4, datasetKey: "dataset-b", issues: ["RECORDED_DATE_MISMATCH"] }),
      occurrence({ key: "4", month: 7, datasetKey: null, issues: ["COORDINATE_ROUNDED"] }),
      occurrence({ key: "5", month: null, datasetKey: null, issues: [] }),
    ],
    8,
  );

  assert.deepEqual(analytics.seasonDistribution, [
    { label: "Winter", count: 2 },
    { label: "Spring", count: 1 },
    { label: "Summer", count: 1 },
    { label: "Fall", count: 0 },
  ]);
  assert.deepEqual(analytics.datasetDistribution, [
    { label: "dataset-a", count: 2 },
    { label: "Unknown dataset", count: 2 },
    { label: "dataset-b", count: 1 },
  ]);
  assert.deepEqual(analytics.issueDistribution, [
    { label: "No listed issues", count: 2 },
    { label: "Coordinate rounded", count: 2 },
    { label: "Recorded date mismatch", count: 1 },
  ]);
  assert.equal(analytics.partialDataNotes.length, 2);
});

test("occurrence analytics expose empty derived states for no loaded records", () => {
  const analytics = buildOccurrenceAnalytics([], 0);

  assert.deepEqual(analytics.seasonDistribution, [
    { label: "Winter", count: 0 },
    { label: "Spring", count: 0 },
    { label: "Summer", count: 0 },
    { label: "Fall", count: 0 },
  ]);
  assert.deepEqual(analytics.datasetDistribution, []);
  assert.deepEqual(analytics.issueDistribution, []);
  assert.deepEqual(analytics.partialDataNotes, ["No GBIF occurrence records were loaded for this scan."]);
});

test("analytics source failures are not cached by shared caches", () => {
  assert.equal(
    cacheHeadersForSourceStatuses([
      { name: "GBIF", status: "error", detail: "GBIF timed out", url: "https://api.gbif.org/v1/occurrence/search" },
      { name: "NOAA Weather.gov", status: "ok", detail: "Point metadata loaded", url: "https://api.weather.gov" },
    ]),
    NO_STORE_CACHE_HEADERS,
  );

  assert.equal(
    cacheHeadersForSourceStatuses([
      { name: "GBIF", status: "ok", detail: "Records loaded", url: "https://api.gbif.org/v1/occurrence/search" },
      { name: "NOAA Weather.gov", status: "warning", detail: "Forecast unavailable", url: "https://api.weather.gov" },
    ]),
    PUBLIC_API_CACHE_HEADERS,
  );
});

function occurrence(overrides: Partial<BirdOccurrence>): BirdOccurrence {
  return {
    key: "record",
    scientificName: "Setophaga petechia",
    commonName: "Yellow Warbler",
    eventDate: "2026-01-12",
    year: 2026,
    month: 1,
    latitude: 31.5,
    longitude: -110.8,
    country: "United States",
    locality: "Sonoita Creek",
    basisOfRecord: "HUMAN_OBSERVATION",
    license: "CC_BY_4_0",
    datasetKey: "dataset-a",
    sourceUrl: "https://example.test/occurrence/1",
    issues: [],
    ...overrides,
  };
}
