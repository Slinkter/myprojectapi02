import { AppError } from "../lib/appError";

export interface RequestOptions {
  signal?: AbortSignal;
}

export interface HttpClient {
  /** Devuelve el JSON sin tipar: quien lo consume debe validarlo. */
  get: (path: string, options?: RequestOptions) => Promise<unknown>;
}

export interface HttpClientConfig {
  baseUrl: string;
  timeoutMs?: number;
  fetchFn?: typeof fetch;
}

const DEFAULT_TIMEOUT_MS = 8000;

export function createHttpClient({
  baseUrl,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  fetchFn = (input, init) => fetch(input, init),
}: HttpClientConfig): HttpClient {
  const root = baseUrl.replace(/\/+$/, "");

  return {
    async get(path, { signal } = {}) {
      const controller = new AbortController();
      let hasTimedOut = false;
      const timeoutId = setTimeout(() => {
        hasTimedOut = true;
        controller.abort();
      }, timeoutMs);
      const handleAbort = () => controller.abort();
      if (signal?.aborted) handleAbort();
      signal?.addEventListener("abort", handleAbort);

      try {
        const response = await fetchFn(`${root}/${path.replace(/^\/+/, "")}`, {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) {
          const code = response.status === 404 ? "notFound" : "http";
          throw new AppError(code, `HTTP ${response.status}`, response.status);
        }

        return await response.json().catch((error: unknown) => {
          if (controller.signal.aborted) throw error;
          throw new AppError("invalidResponse", "La respuesta no es JSON válido", response.status);
        });
      } catch (error) {
        if (error instanceof AppError) throw error;
        if (hasTimedOut) throw new AppError("timeout", `Sin respuesta en ${timeoutMs} ms`);
        if (signal?.aborted) throw error;
        throw new AppError("network", error instanceof Error ? error.message : String(error));
      } finally {
        clearTimeout(timeoutId);
        signal?.removeEventListener("abort", handleAbort);
      }
    },
  };
}
