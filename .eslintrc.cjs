/** Configuración de ESLint, incluidos los límites entre capas FSD. */

/** Prohíbe importar los patrones indicados desde los archivos de `files`. */
const boundary = (files, forbidden, message) => ({
  files,
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ group: forbidden, message }] }],
  },
});

const DEEP_SLICE_IMPORTS = ["@/entities/*/*", "@/features/*/*", "@/widgets/*/*"];

module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  parser: "@typescript-eslint/parser",
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  plugins: ["@typescript-eslint", "react-refresh"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  ignorePatterns: ["dist", "coverage", ".eslintrc.cjs"],
  settings: { react: { version: "18.3" } },
  rules: {
    "react/prop-types": "off",
    "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    "no-console": ["error", { allow: ["error"] }],
  },
  overrides: [
    boundary(
      ["src/shared/**"],
      ["@/app/**", "@/pages/**", "@/widgets/**", "@/features/**", "@/entities/**"],
      "shared no puede depender de capas superiores.",
    ),
    boundary(
      ["src/entities/**"],
      ["@/app/**", "@/pages/**", "@/widgets/**", "@/features/**", "@/entities/**"],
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
  ],
};
