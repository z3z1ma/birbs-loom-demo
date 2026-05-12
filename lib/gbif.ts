import { fetchJson } from "./http";
import type { AnalyticsQuery, BirdOccurrence } from "./types";

type GbifResponse = {
  count?: number;
  results?: unknown[];
};

export type GbifOccurrenceResult = {
  sourceUrl: string;
  totalMatched: number;
  records: BirdOccurrence[];
};

export async function fetchGbifOccurrences(query: AnalyticsQuery): Promise<GbifOccurrenceResult> {
  const url = new URL("https://api.gbif.org/v1/occurrence/search");
  url.searchParams.set("classKey", "212");
  url.searchParams.set("hasCoordinate", "true");
  url.searchParams.set("geometry", boundingBoxWkt(query.latitude, query.longitude, query.radiusKm));
  url.searchParams.set("eventDate", `${query.from},${query.to}`);
  url.searchParams.set("limit", String(query.limit));

  const payload = await fetchJson<GbifResponse>("GBIF", url, {
    headers: {
      Accept: "application/json",
    },
    next: { revalidate: 60 * 30 },
  });

  const records = Array.isArray(payload.results)
    ? payload.results.map(normalizeGbifRecord).filter((record): record is BirdOccurrence => record !== null)
    : [];

  return {
    sourceUrl: url.toString(),
    totalMatched: typeof payload.count === "number" ? payload.count : records.length,
    records,
  };
}

function normalizeGbifRecord(raw: unknown): BirdOccurrence | null {
  if (!isObject(raw)) {
    return null;
  }

  const key = stringValue(raw.key) ?? crypto.randomUUID();
  const scientificName =
    stringValue(raw.species) ??
    stringValue(raw.acceptedScientificName) ??
    stringValue(raw.scientificName) ??
    "Unknown species";
  const eventDate = normalizeDate(stringValue(raw.eventDate));
  const year = numberValue(raw.year);
  const month = numberValue(raw.month) ?? monthFromDate(eventDate);

  return {
    key,
    scientificName,
    commonName: stringValue(raw.vernacularName),
    eventDate,
    year,
    month,
    latitude: numberValue(raw.decimalLatitude),
    longitude: numberValue(raw.decimalLongitude),
    country: stringValue(raw.country),
    locality: stringValue(raw.locality) ?? stringValue(raw.stateProvince),
    basisOfRecord: stringValue(raw.basisOfRecord),
    license: stringValue(raw.license),
    datasetKey: stringValue(raw.datasetKey),
    sourceUrl: stringValue(raw.references) ?? (raw.key !== undefined ? `https://www.gbif.org/occurrence/${raw.key}` : null),
    issues: Array.isArray(raw.issues) ? raw.issues.map(String) : [],
  };
}

function boundingBoxWkt(latitude: number, longitude: number, radiusKm: number) {
  const latDelta = radiusKm / 111.32;
  const cosLatitude = Math.max(Math.cos((latitude * Math.PI) / 180), 0.08);
  const lonDelta = radiusKm / (111.32 * cosLatitude);
  const minLat = clamp(latitude - latDelta, -90, 90);
  const maxLat = clamp(latitude + latDelta, -90, 90);
  const minLon = clamp(longitude - lonDelta, -180, 180);
  const maxLon = clamp(longitude + lonDelta, -180, 180);

  return `POLYGON((${minLon} ${minLat}, ${maxLon} ${minLat}, ${maxLon} ${maxLat}, ${minLon} ${maxLat}, ${minLon} ${minLat}))`;
}

function normalizeDate(value: string | null) {
  if (!value) {
    return null;
  }

  const dateOnly = value.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(dateOnly) ? dateOnly : null;
}

function monthFromDate(value: string | null) {
  if (!value) {
    return null;
  }

  return Number(value.slice(5, 7));
}

function stringValue(value: unknown) {
  if (typeof value === "string" && value.trim() !== "") {
    return value;
  }

  if (typeof value === "number") {
    return String(value);
  }

  return null;
}

function numberValue(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  return null;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}
