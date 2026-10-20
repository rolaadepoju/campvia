import { parseEnv, webPublicEnvSchema } from "@campvia/validation";

/**
 * Public (browser-safe) configuration. Each value is read with direct
 * `process.env.NEXT_PUBLIC_*` access so Next.js inlines it into client
 * bundles; dynamic lookups would be undefined in the browser.
 */
const values = {
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
};

export const clerkPublicEnv = parseEnv(
  webPublicEnvSchema.pick({ NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: true }),
  values,
);

export const supabasePublicEnv = parseEnv(
  webPublicEnvSchema.pick({
    NEXT_PUBLIC_SUPABASE_URL: true,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: true,
  }),
  values,
);
