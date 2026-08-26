/**
 * A deliberately small fetch wrapper - not a full HTTP client library.
 *
 * Both customer-portal (React) and employee-dashboard (Angular, via a thin
 * adapter - Angular projects normally reach for HttpClient, but the parsing/
 * error-shape logic below is still shared) talk to their respective BFF
 * through this. Centralizing it means the token-attachment logic added in
 * Chapter 8 only has to be written once.
 */

export class WgbApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = 'WgbApiError';
  }
}

export interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  /** Attached by @wgb/auth once a session exists - see Chapter 8. */
  accessToken?: string;
}

/**
 * Reads the BFF base URL from whichever bundler injected it
 * (Vite's `import.meta.env`, Next's `process.env`, or a runtime-injected
 * `window.__WGB_CONFIG__` for containerized deploys - see
 * docs/deployment-standards.md, "configuration should change across environments").
 */
export function resolveApiBaseUrl(fallback: string): string {
  if (typeof window !== 'undefined' && (window as any).__WGB_CONFIG__?.apiBaseUrl) {
    return (window as any).__WGB_CONFIG__.apiBaseUrl;
  }
  return fallback;
}

export async function requestJson<TResponse>(
  url: string,
  { body, accessToken, headers, ...rest }: RequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(url, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    let parsedBody: unknown;
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = undefined;
    }
    throw new WgbApiError(
      `Request to ${url} failed with status ${response.status}`,
      response.status,
      parsedBody,
    );
  }

  // 204 No Content etc. - nothing to parse.
  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
}
