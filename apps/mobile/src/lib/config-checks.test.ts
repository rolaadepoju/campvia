import { mobilePublicEnvSchema, parseEnv } from "@campvia/validation";
import { describe, expect, it } from "vitest";

import { buildConfigChecks } from "./config-checks";

// Fake, format-valid placeholders. Not real credentials.
const clerkSchema = mobilePublicEnvSchema.pick({ EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: true });
const supabaseSchema = mobilePublicEnvSchema.pick({
  EXPO_PUBLIC_SUPABASE_URL: true,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: true,
});
const supabaseOk = parseEnv(supabaseSchema, {
  EXPO_PUBLIC_SUPABASE_URL: "https://example-project.supabase.co",
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_placeholder",
});

describe("buildConfigChecks", () => {
  it("passes with development keys", () => {
    const clerk = parseEnv(clerkSchema, {
      EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_test_placeholder",
    });
    const checks = buildConfigChecks(clerk, supabaseOk);
    expect(checks.map((check) => check.status)).toEqual(["pass", "pass"]);
  });

  it("fails on a production Clerk key", () => {
    const clerk = parseEnv(clerkSchema, {
      EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_live_placeholder",
    });
    expect(buildConfigChecks(clerk, supabaseOk)[0]?.status).toBe("fail");
  });

  it("reports missing configuration without exposing values", () => {
    const clerk = parseEnv(clerkSchema, {});
    const supabase = parseEnv(supabaseSchema, {
      EXPO_PUBLIC_SUPABASE_URL: "https://example-project.supabase.co",
      EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_secret_must_not_leak",
    });
    const checks = buildConfigChecks(clerk, supabase);
    expect(checks.map((check) => check.status)).toEqual(["not-configured", "not-configured"]);
    expect(JSON.stringify(checks)).not.toContain("sb_secret_must_not_leak");
  });
});
