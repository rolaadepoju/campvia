import "server-only";

import { auth } from "@clerk/nextjs/server";
import { createCampviaSupabaseClient, type CampviaSupabaseClient } from "@campvia/database";

import { supabasePublicEnv } from "./env";

/**
 * Server-side Supabase client scoped to the signed-in Clerk user.
 *
 * Uses the publishable key plus the caller's Clerk session token; Supabase
 * verifies the token (third-party auth) and RLS enforces ownership. No
 * service-role or secret Supabase key is used anywhere in the web app.
 */
export function createServerSupabaseClient(): CampviaSupabaseClient {
  if (!supabasePublicEnv.success) {
    throw new Error(`Supabase is not configured: ${supabasePublicEnv.problems.join("; ")}`);
  }
  return createCampviaSupabaseClient({
    supabaseUrl: supabasePublicEnv.data.NEXT_PUBLIC_SUPABASE_URL,
    supabasePublishableKey: supabasePublicEnv.data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    getAccessToken: async () => (await auth()).getToken(),
  });
}
