import { NextRequest, NextResponse } from "next/server";
import { NO_STORE_CACHE_HEADERS, PUBLIC_API_CACHE_HEADERS } from "@/lib/cache";
import {
  fetchValhallaRoute,
  isInsideArizonaRoutingRegion,
  parseRoutingQuery,
  routingCaveats,
  RoutingValidationError,
  type RoutingContextResponse,
} from "@/lib/routing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  let query;

  try {
    query = parseRoutingQuery(request.nextUrl.searchParams);
  } catch (error) {
    if (error instanceof RoutingValidationError) {
      return NextResponse.json({ errors: error.issues }, { status: 400, headers: NO_STORE_CACHE_HEADERS });
    }

    return NextResponse.json({ errors: ["Invalid routing query."] }, { status: 400, headers: NO_STORE_CACHE_HEADERS });
  }

  const caveats = routingCaveats();
  const generatedAt = new Date().toISOString();

  if (!isInsideArizonaRoutingRegion(query.from) || !isInsideArizonaRoutingRegion(query.to)) {
    const payload: RoutingContextResponse = {
      status: "outside_region",
      region: "Arizona",
      generatedAt,
      query,
      caveats,
      route: null,
      detail: "First-launch routing is limited to Arizona coordinates.",
      sourceUrl: null,
    };

    return NextResponse.json(payload, { status: 422, headers: NO_STORE_CACHE_HEADERS });
  }

  const valhallaUrl = process.env.VALHALLA_URL;

  if (!valhallaUrl) {
    const payload: RoutingContextResponse = {
      status: "unconfigured",
      region: "Arizona",
      generatedAt,
      query,
      caveats,
      route: null,
      detail: "Set server-side VALHALLA_URL to an Arizona Valhalla service to enable route context.",
      sourceUrl: null,
    };

    return NextResponse.json(payload, { status: 503, headers: NO_STORE_CACHE_HEADERS });
  }

  try {
    const route = await fetchValhallaRoute(query, valhallaUrl);
    const payload: RoutingContextResponse = {
      status: "ok",
      region: "Arizona",
      generatedAt,
      query,
      caveats,
      route,
      detail: "Valhalla route context loaded from the configured Arizona service.",
      sourceUrl: null,
    };

    return NextResponse.json(payload, {
      headers: PUBLIC_API_CACHE_HEADERS,
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Valhalla route request failed.";
    const payload: RoutingContextResponse = {
      status: "source_error",
      region: "Arizona",
      generatedAt,
      query,
      caveats,
      route: null,
      detail,
      sourceUrl: null,
    };

    return NextResponse.json(payload, { status: 502, headers: NO_STORE_CACHE_HEADERS });
  }
}
