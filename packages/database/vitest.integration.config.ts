import { defineConfig } from "vitest/config";

// Runs against the hosted campvia-dev Supabase project and Clerk development
// instance. Requires packages/database/.env.test.local (see .env.test.example).
export default defineConfig({
  test: {
    include: ["src/**/*.integration.test.ts"],
    testTimeout: 30_000,
    hookTimeout: 30_000,
    fileParallelism: false,
  },
});
