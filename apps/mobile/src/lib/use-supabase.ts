import { useAuth } from "@clerk/expo";
import { createCampviaSupabaseClient, type CampviaSupabaseClient } from "@campvia/database";
import { useMemo } from "react";

import { supabaseEnv } from "./env";

/**
 * Supabase client authenticated with the signed-in user's Clerk session
 * token (Supabase third-party auth). Returns null when Supabase is not
 * configured. Uses the publishable key only.
 */
export function useSupabase(): CampviaSupabaseClient | null {
  const { getToken } = useAuth();

  return useMemo(() => {
    if (!supabaseEnv.success) return null;
    return createCampviaSupabaseClient({
      supabaseUrl: supabaseEnv.data.EXPO_PUBLIC_SUPABASE_URL,
      supabasePublishableKey: supabaseEnv.data.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      getAccessToken: () => getToken(),
    });
  }, [getToken]);
}
