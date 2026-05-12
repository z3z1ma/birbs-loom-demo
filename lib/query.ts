import type { AnalyticsQuery } from "./types";

// Practical default expedition anchor: Patagonia-Sonoita Creek Preserve Visitor Center.
const DEFAULT_LATITUDE = 31.528;
const DEFAULT_LONGITUDE = -110.7754;
const DEFAULT_RADIUS_KM = 25;
const DEFAULT_LIMIT = 180;
const MAX_RADIUS_KM = 100;
const MAX_LIMIT = 300;
const MAX_RANGE_DAYS = 366;

export class QueryValidationError extends Error {
  readonly issues: string[];

  constructor(issues: string[]) {
    super(issues.join(" "));
    this.name = "QueryValidationError";
    this.issues = issues;
  }
}

export function defaultDateRange(today = new Date()) {
  const to = toDateInputValue(today);
  const fromDate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  fromDate.setUTCDate(fromDate.getUTCDate() - 90);

  return {
    from: toDateInputValue(fromDate),
    to,
  };
}

export function defaultQuery(): AnalyticsQuery {
  const { from, to } = defaultDateRange();

  return {
    latitude: DEFAULT_LATITUDE,
    longitude: DEFAULT_LONGITUDE,
    radiusKm: DEFAULT_RADIUS_KM,
    from,
    to,
    limit: DEFAULT_LIMIT,
  };
}

export function parseAnalyticsQuery(searchParams: URLSearchParams): AnalyticsQuery {
  const defaults = defaultQuery();
  const issues: string[] = [];

  const latitude = parseNumber(searchParams.get("lat"), defaults.latitude);
  const longitude = parseNumber(searchParams.get("lon"), defaults.longitude);
  const radiusKm = parseNumber(searchParams.get("radiusKm"), defaults.radiusKm);
  const limit = Math.round(parseNumber(searchParams.get("limit"), defaults.limit));
  const from = searchParams.get("from") || defaults.from;
  const to = searchParams.get("to") || defaults.to;

  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    issues.push("Latitude must be between -90 and 90.");
  }

  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    issues.push("Longitude must be between -180 and 180.");
  }

  if (!Number.isFinite(radiusKm) || radiusKm < 1 || radiusKm > MAX_RADIUS_KM) {
    issues.push(`Radius must be between 1 and ${MAX_RADIUS_KM} km.`);
  }

  if (!Number.isFinite(limit) || limit < 25 || limit > MAX_LIMIT) {
    issues.push(`Result limit must be between 25 and ${MAX_LIMIT}.`);
  }

  if (!isDateInputValue(from)) {
    issues.push("From date must be a valid YYYY-MM-DD date.");
  }

  if (!isDateInputValue(to)) {
    issues.push("To date must be a valid YYYY-MM-DD date.");
  }

  if (isDateInputValue(from) && isDateInputValue(to)) {
    const fromTime = dateInputToTime(from);
    const toTime = dateInputToTime(to);
    const rangeDays = Math.round((toTime - fromTime) / 86_400_000);

    if (fromTime > toTime) {
      issues.push("From date must be before or equal to the to date.");
    }

    if (rangeDays > MAX_RANGE_DAYS) {
      issues.push(`Date range must be ${MAX_RANGE_DAYS} days or less for the MVP.`);
    }
  }

  if (issues.length > 0) {
    throw new QueryValidationError(issues);
  }

  return {
    latitude: roundCoordinate(latitude),
    longitude: roundCoordinate(longitude),
    radiusKm: Math.round(radiusKm * 10) / 10,
    from,
    to,
    limit,
  };
}

function parseNumber(value: string | null, fallback: number) {
  if (value === null || value.trim() === "") {
    return fallback;
  }

  return Number(value);
}

function isDateInputValue(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && toDateInputValue(date) === value;
}

function dateInputToTime(value: string) {
  return new Date(`${value}T00:00:00.000Z`).getTime();
}

function toDateInputValue(value: Date) {
  return value.toISOString().slice(0, 10);
}

function roundCoordinate(value: number) {
  return Math.round(value * 10_000) / 10_000;
}
