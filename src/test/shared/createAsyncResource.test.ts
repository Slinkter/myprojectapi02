import { configureStore } from "@reduxjs/toolkit";
import { AppError, createAsyncResource, serializeError } from "@/shared/lib";

interface Deps {
  fetchName: (id: number) => Promise<string | null>;
}

const resource = createAsyncResource({
  name: "thing",
  loader: (id: number, { extra }: { extra: Deps; signal: AbortSignal }) => extra.fetchName(id),
});

const createStore = (fetchName: Deps["fetchName"]) =>
  configureStore({
    reducer: { thing: resource.reducer },
    middleware: (getDefault) => getDefault({ thunk: { extraArgument: { fetchName } } }),
  });

describe("createAsyncResource", () => {
  it("pasa por loading y succeeded", async () => {
    const store = createStore(async () => "Ana");
    const pending = store.dispatch(resource.load(1));
    expect(resource.selectState(store.getState()).status).toBe("loading");
    await pending;
    expect(resource.selectState(store.getState())).toMatchObject({ status: "succeeded", data: "Ana" });
  });

  it("marca notFound si el loader devuelve null o lanza notFound", async () => {
    const empty = createStore(async () => null);
    await empty.dispatch(resource.load(1));
    expect(empty.getState().thing.status).toBe("notFound");

    const missing = createStore(async () => {
      throw new AppError("notFound", "no está", 404);
    });
    await missing.dispatch(resource.load(1));
    expect(missing.getState().thing.status).toBe("notFound");
  });

  it("guarda el error serializado", async () => {
    const store = createStore(async () => {
      throw new AppError("http", "HTTP 500", 500);
    });
    await store.dispatch(resource.load(1));
    expect(store.getState().thing).toMatchObject({ status: "failed", error: { code: "http", status: 500 } });
  });

  it("ignora la respuesta tardía de una petición anterior", async () => {
    const resolvers: Array<(name: string) => void> = [];
    const store = createStore(() => new Promise((resolve) => resolvers.push(resolve)));
    const first = store.dispatch(resource.load(1));
    const second = store.dispatch(resource.load(2));

    resolvers[1]?.("nueva");
    await second;
    resolvers[0]?.("vieja");
    await first;

    expect(store.getState().thing.data).toBe("nueva");
  });

  it("vuelve a idle si se cancela la petición vigente", async () => {
    const store = createStore(() => new Promise(() => {}));
    const pending = store.dispatch(resource.load(1));
    pending.abort();
    await pending;
    expect(store.getState().thing.status).toBe("idle");
  });

  it("serializa errores que no son AppError", () => {
    expect(serializeError(new Error("x"))).toEqual({ code: "unknown", message: "x" });
    expect(serializeError("y")).toEqual({ code: "unknown", message: "y" });
  });
});
