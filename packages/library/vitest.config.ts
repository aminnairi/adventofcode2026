import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    isolate: true,
    coverage: {
      exclude: [
        "vitest.config.ts",
        "oxlint.config.ts",
        "tsconfig.json",
        "package.json",
        "**/index.ts",
      ],
      include: ["**/*.ts"],
    }
  }
});
