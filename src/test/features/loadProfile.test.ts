import { createDependencies } from "@/app/dependencies";
import { loadProfile } from "@/features/user-profile/model/loadProfile";
import { AppError } from "@/shared/lib";
import { createFakeHttp, defaultRoutes } from "../fakes";

const run = (query: string, routes: Record<string, unknown> = defaultRoutes()) => {
  const fake = createFakeHttp(routes);
  const controller = new AbortController();
  const result = loadProfile(query, { extra: createDependencies(fake.http), signal: controller.signal });
  return { result, controller, calls: fake.calls };
};

describe("loadProfile", () => {
  it("carga por ID sin pedir el listado", async () => {
    const { result, calls } = run("1");
    await expect(result).resolves.toMatchObject({ user: { id: 1 }, hasPostsError: false });
    expect(calls).toEqual(["users/1", "posts?userId=1"]);
  });

  it("resuelve un username contra el listado", async () => {
    const { result, calls } = run("bret");
    await expect(result).resolves.toMatchObject({ user: { username: "Bret" } });
    expect(calls[0]).toBe("users");
  });

  it.each(["", "   ", "nadie", "7"])("devuelve null para %j", async (query) => {
    await expect(run(query).result).resolves.toBeNull();
  });

  it("muestra el perfil aunque fallen las publicaciones", async () => {
    const routes = { ...defaultRoutes(), "posts?userId=1": new AppError("http", "HTTP 500", 500) };
    await expect(run("1", routes).result).resolves.toMatchObject({ posts: [], hasPostsError: true });
  });

  it("propaga la cancelación", async () => {
    const routes = { ...defaultRoutes(), "posts?userId=1": Object.assign(new Error("Aborted"), { name: "AbortError" }) };
    const { result, controller } = run("1", routes);
    controller.abort();
    await expect(result).rejects.toMatchObject({ name: "AbortError" });
  });
});
