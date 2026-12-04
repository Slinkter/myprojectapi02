import "./config/zod";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "@fontsource-variable/inter";
import { App } from "./App";
import { createDependencies } from "./dependencies";
import { createAppStore } from "./store";
import "./styles/index.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("No existe el elemento #root");

const store = createAppStore(createDependencies());

createRoot(rootElement).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
