type NextFetchInit = RequestInit & {
  next?: {
    revalidate?: number;
  };
};

export class UpstreamError extends Error {
  readonly status: number | null;
  readonly upstream: string;

  constructor(upstream: string, message: string, status: number | null = null) {
    super(message);
    this.name = "UpstreamError";
    this.upstream = upstream;
    this.status = status;
  }
}

export async function fetchJson<T>(upstream: string, url: URL | string, init: NextFetchInit = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9_000);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new UpstreamError(
        upstream,
        `${upstream} returned ${response.status} ${response.statusText}`,
        response.status,
      );
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof UpstreamError) {
      throw error;
    }

    if (error instanceof Error && error.name === "AbortError") {
      throw new UpstreamError(upstream, `${upstream} request timed out`);
    }

    throw new UpstreamError(upstream, error instanceof Error ? error.message : "Unknown upstream error");
  } finally {
    clearTimeout(timeout);
  }
}

export function formatError(error: unknown) {
  if (error instanceof UpstreamError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown error";
}
