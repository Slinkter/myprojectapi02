import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default defineConfig((env) =>
  mergeConfig(viteConfig(env), {
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "src/test/setup.ts",
      coverage: {
        provider: "v8",
        include: ["src/shared/lib/**", "src/shared/api/**", "src/**/model/**"],
        exclude: ["**/index.ts"],
        thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
      },
    },
  }),
);
