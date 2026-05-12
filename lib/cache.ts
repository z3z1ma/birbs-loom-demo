import type { SourceStatus } from "./types";

export const PUBLIC_API_CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
};

export const NO_STORE_CACHE_HEADERS = {
  "Cache-Control": "no-store",
};

export function cacheHeadersForSourceStatuses(sources: SourceStatus[]) {
  return sources.some((source) => source.status === "error") ? NO_STORE_CACHE_HEADERS : PUBLIC_API_CACHE_HEADERS;
}
