/**
 * Result shape for Phase 0 diagnostic checks shown on the web and mobile
 * development status screens.
 */
export type FoundationCheckStatus = "pass" | "fail" | "not-configured";

export interface FoundationCheck {
  id: string;
  label: string;
  status: FoundationCheckStatus;
  /** Human-readable detail. Must never contain credentials or tokens. */
  detail: string;
}

export function summarizeChecks(checks: readonly FoundationCheck[]): FoundationCheckStatus {
  if (checks.some((check) => check.status === "fail")) return "fail";
  if (checks.some((check) => check.status === "not-configured")) return "not-configured";
  return "pass";
}

const STATUS_LABELS: Record<FoundationCheckStatus, string> = {
  pass: "Pass",
  fail: "Fail",
  "not-configured": "Not configured",
};

export function formatCheckStatus(status: FoundationCheckStatus): string {
  return STATUS_LABELS[status];
}
