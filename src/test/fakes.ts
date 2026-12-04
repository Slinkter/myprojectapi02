import { AppError } from "@/shared/lib";
import type { HttpClient } from "@/shared/api";

export const rawUser = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  phone: "1-770-736-8031",
  website: "hildegard.org",
  company: { name: "Romaguera-Crona", catchPhrase: "Multi-layered client-server" },
  address: { street: "Kulas Light", suite: "Apt. 556", city: "Gwenborough", zipcode: "92998" },
};

export const rawPost = { id: 1, userId: 1, title: "Primer post", body: "Contenido" };

/** Cliente HTTP en memoria: cada ruta responde un valor o lanza un error. */
export function createFakeHttp(routes: Record<string, unknown>) {
  const calls: string[] = [];
  const http: HttpClient = {
    async get(path) {
      calls.push(path);
      if (!(path in routes)) throw new AppError("notFound", "HTTP 404", 404);
      const response = routes[path];
      if (response instanceof Error) throw response;
      return response;
    },
  };
  return { http, calls, routes };
}

export const defaultRoutes = () => ({
  users: [rawUser],
  "users/1": rawUser,
  "posts?userId=1": [rawPost],
});
