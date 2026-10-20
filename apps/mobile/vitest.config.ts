import { defineConfig } from "vitest/config";

// Unit tests for platform-neutral modules only (no React Native imports).
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
  },
});
