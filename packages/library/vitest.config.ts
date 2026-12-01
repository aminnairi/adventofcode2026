import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      include: ["**/*.ts"],
      exclude: ["vitest.config.ts", "tsconfig.json", "package.json", "**/index.ts"],
    }
  }
});
