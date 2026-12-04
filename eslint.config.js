/** Configuración plana de ESLint, incluidos los límites entre capas FSD. */
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

/** Prohíbe importar los patrones indicados desde los archivos de `files`. */
const boundary = (files, forbidden, message) => ({
  files,
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ group: forbidden, message }] }],
  },
});

const UPPER_THAN_ENTITIES = ["@/app/**", "@/pages/**", "@/widgets/**", "@/features/**", "@/entities/**"];
const DEEP_SLICE_IMPORTS = ["@/entities/*/*", "@/features/*/*", "@/widgets/*/*"];

export default defineConfig(
  globalIgnores(["dist", "coverage"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite(),
    ],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules: {
      "no-console": ["error", { allow: ["error"] }],
    },
  },
  boundary(["src/shared/**"], UPPER_THAN_ENTITIES, "shared no puede depender de capas superiores."),
  boundary(
    ["src/entities/**"],
    UPPER_THAN_ENTITIES,
    "Una entidad solo depende de shared; dentro del slice usa rutas relativas.",
  ),
  boundary(
    ["src/features/**"],
    ["@/app/**", "@/pages/**", "@/widgets/**", "@/features/**", ...DEEP_SLICE_IMPORTS],
    "Una feature solo depende de entities (por su index) y shared.",
  ),
  boundary(
    ["src/widgets/**"],
    ["@/app/**", "@/pages/**", "@/widgets/**", ...DEEP_SLICE_IMPORTS],
    "Un widget solo depende de capas inferiores, por su index.",
  ),
  boundary(
    ["src/pages/**"],
    ["@/app/**", "@/pages/**", ...DEEP_SLICE_IMPORTS],
    "Una página solo depende de capas inferiores, por su index.",
  ),
);
