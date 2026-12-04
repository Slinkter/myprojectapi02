import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "../styles/index.css";
import { Catalog } from "./Catalog";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("No existe el elemento #root");

createRoot(rootElement).render(
  <StrictMode>
    <Catalog />
  </StrictMode>,
);
