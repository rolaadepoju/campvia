import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "./database.types.js";

export type CampviaSupabaseClient = SupabaseClient<Database>;

export interface CampviaSupabaseClientOptions {
  /** Base project URL, e.g. https://<ref>.supabase.co */
  supabaseUrl: string;
  /** Supabase publishable key (sb_publishable_). Never a secret or service-role key. */
  supabasePublishableKey: string;
  /**
   * Returns the current Clerk session token, or null when signed out.
   * Supabase verifies this token through its Clerk third-party auth
   * integration; RLS policies read the verified `sub` claim.
   */
  getAccessToken: () => Promise<string | null>;
  /** Override fetch (tests only). */
  fetch?: typeof fetch;
}

/**
 * Creates a Supabase client that authenticates every request with the
 * caller's Clerk session token. Supabase Auth is not used: with `accessToken`
 * set, supabase-js disables its own session handling.
 *
 * Signed-out requests fall back to the publishable key and run as the `anon`
 * role, which has no access to student-owned tables.
 */
export function createCampviaSupabaseClient(
  options: CampviaSupabaseClientOptions,
): CampviaSupabaseClient {
  return createClient<Database>(options.supabaseUrl, options.supabasePublishableKey, {
    accessToken: options.getAccessToken,
    ...(options.fetch ? { global: { fetch: options.fetch } } : {}),
  });
}
