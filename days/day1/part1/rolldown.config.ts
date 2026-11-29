import { defineConfig } from "rolldown";
import run from "@rollup/plugin-run";

const development = Boolean(process.env["ROLLDOWN_WATCH"]);

export default defineConfig({
  platform: "node",
  input: "index.ts",
  plugins: [
    development && run(),
  ],
  output: {
    file: "dist/index.js",
  },
});
