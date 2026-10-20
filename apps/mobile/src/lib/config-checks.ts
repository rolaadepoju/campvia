import type { FoundationCheck } from "@campvia/shared";
import { isClerkDevelopmentKey, type EnvParseResult } from "@campvia/validation";

/**
 * Builds the mobile configuration checks shown on the status screen.
 * Pure function (no React Native imports) so it can be unit tested.
 * Details never include key material.
 */
export function buildConfigChecks(
  clerk: EnvParseResult<{ EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: string }>,
  supabase: EnvParseResult<{
    EXPO_PUBLIC_SUPABASE_URL: string;
    EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: string;
  }>,
): FoundationCheck[] {
  const clerkCheck: FoundationCheck = clerk.success
    ? isClerkDevelopmentKey(clerk.data.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY)
      ? {
          id: "clerk",
          label: "Clerk publishable key",
          status: "pass",
          detail: "Development instance (pk_test_)",
        }
      : {
          id: "clerk",
          label: "Clerk publishable key",
          status: "fail",
          detail: "PRODUCTION key (pk_live_). Phase 0 must use the Development instance.",
        }
    : {
        id: "clerk",
        label: "Clerk publishable key",
        status: "not-configured",
        detail: clerk.problems.join("; "),
      };

  const supabaseCheck: FoundationCheck = supabase.success
    ? {
        id: "supabase",
        label: "Supabase URL and publishable key",
        status: "pass",
        detail: "Configured",
      }
    : {
        id: "supabase",
        label: "Supabase URL and publishable key",
        status: "not-configured",
        detail: supabase.problems.join("; "),
      };

  return [clerkCheck, supabaseCheck];
}
