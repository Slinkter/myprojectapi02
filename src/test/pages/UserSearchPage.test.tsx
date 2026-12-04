import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { App } from "@/app/App";
import { createDependencies } from "@/app/dependencies";
import { createAppStore } from "@/app/store";
import { AppError } from "@/shared/lib";
import { createFakeHttp, defaultRoutes } from "../fakes";

const renderApp = (routes: Record<string, unknown> = defaultRoutes()) => {
  const fake = createFakeHttp(routes);
  render(
    <Provider store={createAppStore(createDependencies(fake.http))}>
      <App />
    </Provider>,
  );
  return { ...fake, user: userEvent.setup() };
};

describe("página de búsqueda", () => {
  it("carga el usuario inicial con una sola petición por recurso", async () => {
    const { calls } = renderApp();
    expect(await screen.findByRole("heading", { level: 2, name: "Leanne Graham" })).toBeInTheDocument();
    expect(calls).toEqual(["users/1", "posts?userId=1"]);
  });

  it("tiene un solo main y un solo h1", async () => {
    renderApp();
    await screen.findByText("Primer post");
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("muestra el error inicial y permite reintentar", async () => {
    const { routes, user } = renderApp({ ...defaultRoutes(), "users/1": new AppError("network", "sin red") });
    expect(await screen.findByRole("alert")).toHaveTextContent("No hay conexión con el servidor.");

    routes["users/1"] = defaultRoutes()["users/1"];
    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(await screen.findByText("Primer post")).toBeInTheDocument();
  });

  it("informa cuando no encuentra el usuario", async () => {
    const { user } = renderApp();
    await screen.findByText("Primer post");
    const input = screen.getByRole("textbox");
    await user.clear(input);
    await user.type(input, "nadie{Enter}");
    expect(await screen.findByRole("heading", { name: "Usuario no encontrado" })).toBeInTheDocument();
  });
});
