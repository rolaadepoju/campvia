import "server-only";

import type { FoundationCheck } from "@campvia/shared";
import { isClerkDevelopmentKey } from "@campvia/validation";

import { clerkPublicEnv, supabasePublicEnv } from "./env";
import { clerkServerEnv } from "./server-env";

/** True when Clerk can run: publishable key (public) and secret key (server). */
export const isClerkConfigured = clerkPublicEnv.success && clerkServerEnv.success;

export const isSupabaseConfigured = supabasePublicEnv.success;

/**
 * Configuration checks for the development status page. Details name
 * variables and instance types only; no key material is ever included.
 */
export function getConfigurationChecks(): FoundationCheck[] {
  const clerkInstance = clerkPublicEnv.success
    ? isClerkDevelopmentKey(clerkPublicEnv.data.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
      ? "Development instance (pk_test_)"
      : "PRODUCTION instance (pk_live_). Phase 0 must use the Development instance."
    : null;

  return [
    {
      id: "clerk-publishable",
      label: "Clerk publishable key",
      status: clerkPublicEnv.success
        ? clerkInstance?.startsWith("Development")
          ? "pass"
          : "fail"
        : "not-configured",
      detail: clerkInstance ?? describeProblems(clerkPublicEnv),
    },
    {
      id: "clerk-secret",
      label: "Clerk secret key (server only)",
      status: clerkServerEnv.success ? "pass" : "not-configured",
      detail: clerkServerEnv.success ? "Present on the server" : describeProblems(clerkServerEnv),
    },
    {
      id: "supabase-public",
      label: "Supabase URL and publishable key",
      status: supabasePublicEnv.success ? "pass" : "not-configured",
      detail: supabasePublicEnv.success ? "Configured" : describeProblems(supabasePublicEnv),
    },
  ];
}

function describeProblems(result: { success: boolean; problems?: string[] }): string {
  return result.problems?.join("; ") ?? "Not configured";
}
