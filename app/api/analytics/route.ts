import { NextRequest, NextResponse } from "next/server";
import { buildOccurrenceAnalytics } from "@/lib/analytics";
import { cacheHeadersForSourceStatuses, NO_STORE_CACHE_HEADERS } from "@/lib/cache";
import { fetchGbifOccurrences } from "@/lib/gbif";
import { formatError } from "@/lib/http";
import { fetchNoaaContext } from "@/lib/noaa";
import { parseAnalyticsQuery, QueryValidationError } from "@/lib/query";
import type { AnalyticsResponse, SourceStatus } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  let query;

  try {
    query = parseAnalyticsQuery(request.nextUrl.searchParams);
  } catch (error) {
    if (error instanceof QueryValidationError) {
      return NextResponse.json({ errors: error.issues }, { status: 400, headers: NO_STORE_CACHE_HEADERS });
    }

    return NextResponse.json({ errors: ["Invalid analytics query."] }, { status: 400, headers: NO_STORE_CACHE_HEADERS });
  }

  const [gbifResult, noaaResult] = await Promise.allSettled([
    fetchGbifOccurrences(query),
    fetchNoaaContext(query),
  ]);

  const sources: SourceStatus[] = [];
  const warnings: string[] = [];

  const gbif =
    gbifResult.status === "fulfilled"
      ? buildOccurrenceAnalytics(gbifResult.value.records, gbifResult.value.totalMatched)
      : null;

  if (gbifResult.status === "fulfilled") {
    sources.push({
      name: "GBIF",
      status: "ok",
      detail: `${gbifResult.value.records.length.toLocaleString()} records loaded from ${gbifResult.value.totalMatched.toLocaleString()} matched occurrences.`,
      url: gbifResult.value.sourceUrl,
    });
  } else {
    const detail = formatError(gbifResult.reason);
    warnings.push(detail);
    sources.push({
      name: "GBIF",
      status: "error",
      detail,
      url: "https://api.gbif.org/v1/occurrence/search",
    });
  }

  const noaa = noaaResult.status === "fulfilled" ? noaaResult.value : null;

  if (noaaResult.status === "fulfilled") {
    if (noaaResult.value.warning) {
      warnings.push(noaaResult.value.warning);
    }

    sources.push({
      name: "NOAA Weather.gov",
      status: noaaResult.value.warning ? "warning" : "ok",
      detail: noaaResult.value.warning ?? "Point metadata and hourly forecast context loaded.",
      url: noaaResult.value.sourceUrl,
    });
  } else {
    const detail = formatError(noaaResult.reason);
    warnings.push(detail);
    sources.push({
      name: "NOAA Weather.gov",
      status: "error",
      detail,
      url: "https://api.weather.gov",
    });
  }

  sources.push({
    name: "iNaturalist",
    status: "planned",
    detail: "Verified as no-credential for birds with taxon_id=3; planned after source normalization hardening.",
    url: "https://api.inaturalist.org/v1/observations?taxon_id=3",
  });

  const payload: AnalyticsResponse = {
    query,
    generatedAt: new Date().toISOString(),
    gbif,
    noaa,
    sources,
    warnings,
  };

  return NextResponse.json(payload, {
    headers: cacheHeadersForSourceStatuses(sources),
  });
}
