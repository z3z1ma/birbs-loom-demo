import { fetchJson } from "./http";
import type { AnalyticsQuery, NoaaContext } from "./types";

type NoaaPointResponse = {
  properties?: {
    forecastHourly?: string;
    relativeLocation?: {
      properties?: {
        city?: string;
        state?: string;
      };
    };
    timeZone?: string;
    radarStation?: string;
    astronomicalData?: {
      sunrise?: string;
      sunset?: string;
    };
  };
};

type NoaaForecastResponse = {
  properties?: {
    periods?: Array<{
      name?: string;
      startTime?: string;
      temperature?: number;
      temperatureUnit?: string;
      windSpeed?: string;
      windDirection?: string;
      shortForecast?: string;
    }>;
  };
};

const NOAA_USER_AGENT =
  process.env.BIRBS_USER_AGENT || "birbs-analytics/0.1 (local development; https://example.invalid)";

export async function fetchNoaaContext(query: AnalyticsQuery): Promise<NoaaContext> {
  const pointUrl = new URL(`https://api.weather.gov/points/${query.latitude},${query.longitude}`);
  const point = await fetchJson<NoaaPointResponse>("NOAA Weather.gov", pointUrl, {
    headers: noaaHeaders(),
    next: { revalidate: 60 * 15 },
  });

  const properties = point.properties;
  let forecast: NoaaContext["forecast"] = null;
  const warnings: string[] = [];

  if (properties?.forecastHourly) {
    try {
      const forecastPayload = await fetchJson<NoaaForecastResponse>(
        "NOAA Weather.gov hourly forecast",
        properties.forecastHourly,
        {
          headers: noaaHeaders(),
          next: { revalidate: 60 * 15 },
        },
      );
      const period = forecastPayload.properties?.periods?.[0];

      if (period) {
        forecast = {
          name: period.name ?? null,
          startTime: period.startTime ?? null,
          temperature:
            typeof period.temperature === "number"
              ? `${period.temperature}${period.temperatureUnit ?? ""}`
              : null,
          windSpeed: period.windSpeed ?? null,
          windDirection: period.windDirection ?? null,
          shortForecast: period.shortForecast ?? null,
        };
      }
    } catch (error) {
      warnings.push(error instanceof Error ? error.message : "NOAA hourly forecast unavailable");
    }
  } else {
    warnings.push("NOAA point metadata did not include an hourly forecast URL.");
  }

  if (!properties?.astronomicalData?.sunrise || !properties?.astronomicalData?.sunset) {
    warnings.push("NOAA point metadata did not include sunrise/sunset daylight fields for this point.");
  }

  const city = properties?.relativeLocation?.properties?.city;
  const state = properties?.relativeLocation?.properties?.state;
  const relativeLocation = city && state ? `${city}, ${state}` : city ?? state ?? null;

  return {
    sourceUrl: pointUrl.toString(),
    relativeLocation,
    timeZone: properties?.timeZone ?? null,
    radarStation: properties?.radarStation ?? null,
    sunrise: properties?.astronomicalData?.sunrise ?? null,
    sunset: properties?.astronomicalData?.sunset ?? null,
    forecast,
    warning: warnings.length > 0 ? warnings.join(" ") : null,
  };
}

function noaaHeaders() {
  return {
    Accept: "application/geo+json, application/json",
    "User-Agent": NOAA_USER_AGENT,
  };
}
