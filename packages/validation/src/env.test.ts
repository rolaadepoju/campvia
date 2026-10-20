import { describe, expect, it } from "vitest";

import { isClerkDevelopmentKey, parseEnv, webPublicEnvSchema, webServerEnvSchema } from "./env.js";

// Clearly fake, format-valid placeholder values. Not real credentials.
const valid = {
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_test_ZXhhbXBsZS5jbGVyay5hY2NvdW50cy5kZXYk",
  NEXT_PUBLIC_SUPABASE_URL: "https://example-project.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_placeholder_value",
};

describe("webPublicEnvSchema", () => {
  it("accepts valid public configuration", () => {
    const result = parseEnv(webPublicEnvSchema, valid);
    expect(result.success).toBe(true);
  });

  it("reports missing variables by name", () => {
    const result = parseEnv(webPublicEnvSchema, {});
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.problems).toContain("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: is missing");
      expect(result.problems).toHaveLength(3);
    }
  });

  it("treats empty strings as missing", () => {
    const result = parseEnv(webPublicEnvSchema, { ...valid, NEXT_PUBLIC_SUPABASE_URL: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.problems).toEqual(["NEXT_PUBLIC_SUPABASE_URL: is missing"]);
    }
  });

  it("rejects a Supabase secret key used as the public key", () => {
    const secret = "sb_secret_should_never_be_public";
    const result = parseEnv(webPublicEnvSchema, {
      ...valid,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: secret,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.problems.join(" ")).not.toContain(secret);
    }
  });

  it("rejects a legacy JWT-style key", () => {
    const result = parseEnv(webPublicEnvSchema, {
      ...valid,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "eyJhbGciOiJIUzI1NiJ9.e30.signature",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a Clerk secret key used as the publishable key", () => {
    const result = parseEnv(webPublicEnvSchema, {
      ...valid,
      NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "sk_test_abc123",
    });
    expect(result.success).toBe(false);
  });

  it.each([
    "http://example-project.supabase.co",
    "https://example-project.supabase.co/rest/v1",
    "https://example-project.supabase.co/?x=1",
    "not a url",
  ])("rejects unsafe or malformed Supabase URL %s", (url) => {
    const result = parseEnv(webPublicEnvSchema, { ...valid, NEXT_PUBLIC_SUPABASE_URL: url });
    expect(result.success).toBe(false);
  });
});

describe("webServerEnvSchema", () => {
  it("requires a Clerk secret key without echoing invalid values", () => {
    const leaked = "pk_test_not_a_secret";
    const result = parseEnv(webServerEnvSchema, { CLERK_SECRET_KEY: leaked });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.problems.join(" ")).not.toContain(leaked);
    }
  });
});

describe("isClerkDevelopmentKey", () => {
  it("identifies development and production keys", () => {
    expect(isClerkDevelopmentKey("pk_test_abc")).toBe(true);
    expect(isClerkDevelopmentKey("pk_live_abc")).toBe(false);
  });
});
