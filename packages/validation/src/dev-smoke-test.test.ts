import { describe, expect, it } from "vitest";

import { devSmokeTestIdSchema, devSmokeTestNoteSchema } from "./dev-smoke-test.js";

describe("devSmokeTestNoteSchema", () => {
  it("trims and accepts a normal note", () => {
    expect(devSmokeTestNoteSchema.parse("  hello  ")).toBe("hello");
  });

  it("rejects blank notes", () => {
    expect(devSmokeTestNoteSchema.safeParse("   ").success).toBe(false);
  });

  it("enforces the 200 character limit", () => {
    expect(devSmokeTestNoteSchema.safeParse("a".repeat(200)).success).toBe(true);
    expect(devSmokeTestNoteSchema.safeParse("a".repeat(201)).success).toBe(false);
  });
});

describe("devSmokeTestIdSchema", () => {
  it("accepts UUIDs and rejects other strings", () => {
    expect(devSmokeTestIdSchema.safeParse("0b3c5d1e-8f4a-4b6c-9d2e-1f3a5b7c9d0e").success).toBe(
      true,
    );
    expect(devSmokeTestIdSchema.safeParse("1 or 1=1").success).toBe(false);
  });
});
