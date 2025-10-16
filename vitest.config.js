import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["js/**/*.spec.js"],
    exclude: ["e2e/**", "node_modules/**"],
    coverage: { reporter: ["text", "html", "lcov"] },
  },
});
