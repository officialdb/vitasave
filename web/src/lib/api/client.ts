export class ApiClientError extends Error {
  public readonly status: number;
  public readonly detail: string;
  public readonly isBackendGap: boolean;
  public readonly isBackendOffline: boolean;

  constructor(
    message: string,
    status: number,
    options?: { isBackendGap?: boolean; isBackendOffline?: boolean },
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.detail = message;
    this.isBackendGap = Boolean(options?.isBackendGap);
    this.isBackendOffline = Boolean(options?.isBackendOffline);
  }
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  signal?: AbortSignal;
  expectExtensionEndpoint?: boolean;
}

function buildUrl(path: string, query?: RequestOptions["query"]): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const base = `/api/backend${cleanPath}`;
  if (!query) return base;

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      params.set(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = buildUrl(path, options.query);
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      credentials: "include",
      cache: "no-store",
      signal: options.signal,
    });
  } catch (err) {
    throw new ApiClientError(
      err instanceof Error ? err.message : "Unable to reach VitaSave API gateway",
      503,
      { isBackendOffline: true },
    );
  }

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { detail: text };
    }
  }

  if (!response.ok) {
    const detail =
      typeof parsed === "object" && parsed !== null && "detail" in parsed
        ? String((parsed as { detail: unknown }).detail)
        : typeof parsed === "object" && parsed !== null && "message" in parsed
          ? String((parsed as { message: unknown }).message)
          : `Request failed with status ${response.status}`;

    const isBackendGap =
      Boolean(options.expectExtensionEndpoint) && (response.status === 404 || response.status === 501);
    const isBackendOffline = response.status === 502 || response.status === 503 || response.status === 504;

    throw new ApiClientError(detail, response.status, {
      isBackendGap,
      isBackendOffline,
    });
  }

  return (parsed ?? {}) as T;
}
