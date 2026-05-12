import assert from "node:assert/strict";
import test, { afterEach } from "node:test";

import { fetchGbifOccurrences } from "../lib/gbif";
import { UpstreamError } from "../lib/http";
import { fetchNoaaContext } from "../lib/noaa";
import { parseAnalyticsQuery, QueryValidationError } from "../lib/query";
import type { AnalyticsQuery } from "../lib/types";

const query: AnalyticsQuery = {
  latitude: 31.528,
  longitude: -110.7754,
  radiusKm: 25,
  from: "2026-01-01",
  to: "2026-02-01",
  limit: 50,
};

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("GBIF normalization keeps valid records and labels missing fields", async () => {
  mockFetchJson([
    {
      count: 2,
      results: [
        {
          key: 123,
          species: "Setophaga petechia",
          vernacularName: "Yellow Warbler",
          eventDate: "2026-01-12T09:15:00",
          decimalLatitude: 31.5,
          decimalLongitude: -110.8,
          country: "United States",
          locality: "Sonoita Creek",
          basisOfRecord: "HUMAN_OBSERVATION",
          license: "CC_BY_4_0",
          datasetKey: "dataset-1",
          references: "https://example.test/occurrence/123",
          issues: ["GEODETIC_DATUM_ASSUMED_WGS84"],
        },
        {
          key: "missing-fields",
          decimalLatitude: 31.6,
          decimalLongitude: -110.7,
        },
      ],
    },
  ]);

  const result = await fetchGbifOccurrences(query);

  assert.equal(result.totalMatched, 2);
  assert.equal(result.records.length, 2);
  assert.deepEqual(result.records[0], {
    key: "123",
    scientificName: "Setophaga petechia",
    commonName: "Yellow Warbler",
    eventDate: "2026-01-12",
    year: null,
    month: 1,
    latitude: 31.5,
    longitude: -110.8,
    country: "United States",
    locality: "Sonoita Creek",
    basisOfRecord: "HUMAN_OBSERVATION",
    license: "CC_BY_4_0",
    datasetKey: "dataset-1",
    sourceUrl: "https://example.test/occurrence/123",
    issues: ["GEODETIC_DATUM_ASSUMED_WGS84"],
  });
  assert.equal(result.records[1].scientificName, "Unknown species");
  assert.equal(result.records[1].eventDate, null);
  assert.equal(result.records[1].license, null);
});

test("GBIF normalization returns empty results and maps upstream errors", async () => {
  mockFetchJson([{ count: 0, results: [] }]);

  const empty = await fetchGbifOccurrences(query);
  assert.equal(empty.totalMatched, 0);
  assert.deepEqual(empty.records, []);

  mockFetchResponse([{ ok: false, status: 503, statusText: "Service Unavailable", json: async () => ({}) }]);

  await assert.rejects(fetchGbifOccurrences(query), (error) => {
    assert.equal(error instanceof UpstreamError, true);
    assert.equal((error as UpstreamError).upstream, "GBIF");
    assert.equal((error as UpstreamError).status, 503);
    assert.match((error as Error).message, /GBIF returned 503 Service Unavailable/);
    return true;
  });
});

test("NOAA normalization loads point metadata, forecast, and warnings", async () => {
  mockFetchJson([
    {
      properties: {
        forecastHourly: "https://api.weather.gov/gridpoints/TWC/1,2/forecast/hourly",
        relativeLocation: { properties: { city: "Patagonia", state: "AZ" } },
        timeZone: "America/Phoenix",
        radarStation: "KEMX",
        astronomicalData: {
          sunrise: "2026-01-01T14:21:00+00:00",
          sunset: "2026-01-02T00:36:00+00:00",
        },
      },
    },
    {
      properties: {
        periods: [
          {
            name: "This Hour",
            startTime: "2026-01-01T08:00:00-07:00",
            temperature: 58,
            temperatureUnit: "F",
            windSpeed: "5 mph",
            windDirection: "NE",
            shortForecast: "Sunny",
          },
        ],
      },
    },
  ]);

  const context = await fetchNoaaContext(query);

  assert.equal(context.relativeLocation, "Patagonia, AZ");
  assert.equal(context.timeZone, "America/Phoenix");
  assert.equal(context.radarStation, "KEMX");
  assert.equal(context.sunrise, "2026-01-01T14:21:00+00:00");
  assert.equal(context.sunset, "2026-01-02T00:36:00+00:00");
  assert.equal(context.forecast?.temperature, "58F");
  assert.equal(context.forecast?.shortForecast, "Sunny");
  assert.equal(context.warning, null);
});

test("NOAA normalization records unavailable data and maps upstream errors", async () => {
  mockFetchJson([{ properties: { relativeLocation: { properties: { city: "Patagonia" } } } }]);

  const unavailable = await fetchNoaaContext(query);
  assert.equal(unavailable.relativeLocation, "Patagonia");
  assert.equal(unavailable.forecast, null);
  assert.match(unavailable.warning ?? "", /hourly forecast URL/);
  assert.match(unavailable.warning ?? "", /sunrise\/sunset/);

  mockFetchResponse([{ ok: false, status: 500, statusText: "Internal Server Error", json: async () => ({}) }]);

  await assert.rejects(fetchNoaaContext(query), (error) => {
    assert.equal(error instanceof UpstreamError, true);
    assert.equal((error as UpstreamError).upstream, "NOAA Weather.gov");
    assert.equal((error as UpstreamError).status, 500);
    assert.match((error as Error).message, /NOAA Weather\.gov returned 500 Internal Server Error/);
    return true;
  });
});

test("query validation covers bounds, date order, radius, and limits", () => {
  assert.deepEqual(
    parseAnalyticsQuery(
      new URLSearchParams({
        lat: "31.123456",
        lon: "-110.987654",
        radiusKm: "25.04",
        from: "2026-01-01",
        to: "2026-01-31",
        limit: "50.4",
      }),
    ),
    {
      latitude: 31.1235,
      longitude: -110.9877,
      radiusKm: 25,
      from: "2026-01-01",
      to: "2026-01-31",
      limit: 50,
    },
  );

  assertValidationIssues({ lat: "91", lon: "-181" }, [/Latitude/, /Longitude/]);
  assertValidationIssues({ from: "2026-02-01", to: "2026-01-01" }, [/before or equal/]);
  assertValidationIssues({ radiusKm: "0.5" }, [/Radius/]);
  assertValidationIssues({ radiusKm: "101" }, [/Radius/]);
  assertValidationIssues({ limit: "24" }, [/Result limit/]);
  assertValidationIssues({ limit: "301" }, [/Result limit/]);
});

function assertValidationIssues(values: Record<string, string>, expected: RegExp[]) {
  assert.throws(
    () => parseAnalyticsQuery(new URLSearchParams(values)),
    (error) => {
      assert.equal(error instanceof QueryValidationError, true);
      const issues = (error as QueryValidationError).issues.join(" ");
      for (const pattern of expected) {
        assert.match(issues, pattern);
      }
      return true;
    },
  );
}

function mockFetchJson(payloads: unknown[]) {
  mockFetchResponse(payloads.map((payload) => ({ ok: true, status: 200, statusText: "OK", json: async () => payload })));
}

function mockFetchResponse(responses: Array<Pick<Response, "ok" | "status" | "statusText" | "json">>) {
  const queue = [...responses];
  globalThis.fetch = async () => {
    const response = queue.shift();
    if (!response) {
      throw new Error("Unexpected fetch call");
    }

    return response as Response;
  };
}
