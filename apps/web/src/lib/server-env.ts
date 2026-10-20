import "server-only";

import { parseEnv, webServerEnvSchema } from "@campvia/validation";

/** Server-only secrets. Importing this module from a Client Component fails the build. */
export const clerkServerEnv = parseEnv(webServerEnvSchema, {
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
});
