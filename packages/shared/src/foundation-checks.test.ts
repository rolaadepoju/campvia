import { describe, expect, it } from "vitest";

import { formatCheckStatus, summarizeChecks, type FoundationCheck } from "./foundation-checks.js";

const check = (status: FoundationCheck["status"]): FoundationCheck => ({
  id: status,
  label: status,
  status,
  detail: "",
});

describe("summarizeChecks", () => {
  it("passes only when every check passes", () => {
    expect(summarizeChecks([check("pass"), check("pass")])).toBe("pass");
  });

  it("reports failure ahead of missing configuration", () => {
    expect(summarizeChecks([check("not-configured"), check("fail"), check("pass")])).toBe("fail");
  });

  it("reports missing configuration when nothing failed", () => {
    expect(summarizeChecks([check("pass"), check("not-configured")])).toBe("not-configured");
  });

  it("treats an empty list as passing", () => {
    expect(summarizeChecks([])).toBe("pass");
  });
});

describe("formatCheckStatus", () => {
  it("returns readable labels", () => {
    expect(formatCheckStatus("not-configured")).toBe("Not configured");
  });
});
