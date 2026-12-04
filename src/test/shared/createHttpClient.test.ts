import { createHttpClient } from "@/shared/api";

const jsonResponse = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

/** fetch que solo termina cuando se aborta su señal. */
const hangingFetch: typeof fetch = (_input, init) =>
  new Promise((_resolve, reject) => {
    const fail = () => reject(new DOMException("Aborted", "AbortError"));
    if (init?.signal?.aborted) fail();
    init?.signal?.addEventListener("abort", fail);
  });

describe("createHttpClient", () => {
  it("une la URL base con la ruta y devuelve el JSON", async () => {
    const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ ok: true }));
    const http = createHttpClient({ baseUrl: "https://api.test/", fetchFn });

    await expect(http.get("/users")).resolves.toEqual({ ok: true });
    expect(fetchFn.mock.calls[0]?.[0]).toBe("https://api.test/users");
  });

  it.each([
    [404, "notFound"],
    [500, "http"],
  ])("traduce el estado %i a %s", async (status, code) => {
    const http = createHttpClient({ baseUrl: "https://api.test", fetchFn: async () => jsonResponse({}, status) });
    await expect(http.get("x")).rejects.toMatchObject({ code, status });
  });

  it("marca como invalidResponse un cuerpo que no es JSON", async () => {
    const http = createHttpClient({ baseUrl: "https://api.test", fetchFn: async () => new Response("<html>") });
    await expect(http.get("x")).rejects.toMatchObject({ code: "invalidResponse" });
  });

  it("traduce un fallo de red", async () => {
    const http = createHttpClient({
      baseUrl: "https://api.test",
      fetchFn: async () => {
        throw new TypeError("Failed to fetch");
      },
    });
    await expect(http.get("x")).rejects.toMatchObject({ code: "network" });
  });

  it("corta por timeout", async () => {
    const http = createHttpClient({ baseUrl: "https://api.test", timeoutMs: 5, fetchFn: hangingFetch });
    await expect(http.get("x")).rejects.toMatchObject({ code: "timeout" });
  });

  it("propaga la cancelación del llamador, antes o durante la petición", async () => {
    const http = createHttpClient({ baseUrl: "https://api.test", fetchFn: hangingFetch });
    const controller = new AbortController();
    const pending = http.get("x", { signal: controller.signal });
    controller.abort();

    await expect(pending).rejects.toMatchObject({ name: "AbortError" });
    await expect(http.get("x", { signal: controller.signal })).rejects.toMatchObject({ name: "AbortError" });
  });

  it("usa fetch global por defecto", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(jsonResponse([1]));
    await expect(createHttpClient({ baseUrl: "https://api.test" }).get("x")).resolves.toEqual([1]);
    spy.mockRestore();
  });
});
