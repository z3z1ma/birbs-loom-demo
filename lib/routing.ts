export type RoutingCoordinate = {
  latitude: number;
  longitude: number;
};

export type RoutingQuery = {
  from: RoutingCoordinate;
  to: RoutingCoordinate;
  costing: "pedestrian";
};

export type RoutingContextResponse = {
  status: "ok" | "unconfigured" | "outside_region" | "source_error";
  region: "Arizona";
  generatedAt: string;
  query: RoutingQuery;
  caveats: string[];
  route: unknown | null;
  detail: string;
  sourceUrl: string | null;
};

const ARIZONA_BOUNDS = {
  minLatitude: 31.2,
  maxLatitude: 37.1,
  minLongitude: -114.9,
  maxLongitude: -109.0,
};

export class RoutingValidationError extends Error {
  readonly issues: string[];

  constructor(issues: string[]) {
    super(issues.join(" "));
    this.name = "RoutingValidationError";
    this.issues = issues;
  }
}

export function parseRoutingQuery(searchParams: URLSearchParams): RoutingQuery {
  const issues: string[] = [];
  const from = parseCoordinate(searchParams, "from", issues);
  const to = parseCoordinate(searchParams, "to", issues);
  const requestedCosting = searchParams.get("costing") || "pedestrian";

  if (requestedCosting !== "pedestrian") {
    issues.push("Costing must be pedestrian for the first-launch routing boundary.");
  }

  if (issues.length > 0 || !from || !to) {
    throw new RoutingValidationError(issues.length > 0 ? issues : ["Route requires from and to coordinates."]);
  }

  return { from, to, costing: "pedestrian" };
}

export function isInsideArizonaRoutingRegion(coordinate: RoutingCoordinate) {
  return (
    coordinate.latitude >= ARIZONA_BOUNDS.minLatitude &&
    coordinate.latitude <= ARIZONA_BOUNDS.maxLatitude &&
    coordinate.longitude >= ARIZONA_BOUNDS.minLongitude &&
    coordinate.longitude <= ARIZONA_BOUNDS.maxLongitude
  );
}

export function routingCaveats() {
  return [
    "Routing is Arizona-scoped planning context for expedition preparation.",
    "Routing output is not official navigation, trail-condition, closure, access, or safety guidance.",
    "Verify access, land rules, weather, road conditions, and trail safety with authoritative local sources before travel.",
  ];
}

export async function fetchValhallaRoute(query: RoutingQuery, valhallaUrl: string) {
  const url = new URL("/route", normalizeBaseUrl(valhallaUrl));
  url.searchParams.set(
    "json",
    JSON.stringify({
      locations: [
        { lat: query.from.latitude, lon: query.from.longitude },
        { lat: query.to.latitude, lon: query.to.longitude },
      ],
      costing: query.costing,
      directions_options: {
        units: "miles",
      },
    }),
  );

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) {
    throw new Error(`Valhalla route request failed with HTTP ${response.status}.`);
  }

  return response.json() as Promise<unknown>;
}

function parseCoordinate(searchParams: URLSearchParams, prefix: "from" | "to", issues: string[]) {
  const latitude = parseNumber(searchParams.get(`${prefix}Lat`));
  const longitude = parseNumber(searchParams.get(`${prefix}Lon`));

  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    issues.push(`${prefix}Lat must be between -90 and 90.`);
  }

  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    issues.push(`${prefix}Lon must be between -180 and 180.`);
  }

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }

  return {
    latitude: roundCoordinate(latitude),
    longitude: roundCoordinate(longitude),
  };
}

function parseNumber(value: string | null) {
  if (value === null || value.trim() === "") {
    return Number.NaN;
  }

  return Number(value);
}

function roundCoordinate(value: number) {
  return Math.round(value * 10_000) / 10_000;
}

function normalizeBaseUrl(value: string) {
  return value.endsWith("/") ? value : `${value}/`;
}
