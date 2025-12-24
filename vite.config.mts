import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  resolve: {
    extensions: [".ts", ".js", ".mts", ".mjs", ".json"],
  },
  test: {
    dir: "src",
    projects: [
      {
        plugins: [tsconfigPaths()],
        resolve: {
          extensions: [".ts", ".js", ".mts", ".mjs", ".json"],
        },
        test: {
          name: "unit",
          include: ["src/services/**/*.spec.ts"],
        },
      },
      {
        plugins: [tsconfigPaths()],
        resolve: {
          extensions: [".ts", ".js", ".mts", ".mjs", ".json"],
        },
        test: {
          name: "e2e",
          include: ["src/http/controllers/**/*.spec.ts"],
          environment:
            "./prisma/vitest-environment-prisma/prisma-test-environment.ts",
        },
      },
    ],
  },
});
