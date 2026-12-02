import { defineConfig } from "oxlint";

export default defineConfig({
  categories: {
    correctness: "error",
    pedantic: "error",
    suspicious: "error",
  },
  options: {
    typeAware: true,
    typeCheck: true,
  },
  rules: {
    "no-shadow": ["off"],
    "no-var": ["error"],
    "prefer-const": ["error"],
  }
});
