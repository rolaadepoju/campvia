import { mobilePublicEnvSchema, parseEnv } from "@campvia/validation";

/**
 * Public configuration embedded in the app bundle. Direct
 * `process.env.EXPO_PUBLIC_*` access is required for Expo to inline values.
 * Only publishable keys may ever appear here.
 */
const values = {
  EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY,
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
};

export const clerkEnv = parseEnv(
  mobilePublicEnvSchema.pick({ EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: true }),
  values,
);

export const supabaseEnv = parseEnv(
  mobilePublicEnvSchema.pick({
    EXPO_PUBLIC_SUPABASE_URL: true,
    EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: true,
  }),
  values,
);
