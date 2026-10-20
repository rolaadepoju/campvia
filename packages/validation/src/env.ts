import { z } from "zod";

/**
 * Environment schemas for each runtime. Public values are safe to ship in
 * client bundles; server values must only be read in server-only modules.
 *
 * Error messages name the variable but never echo its value.
 */

export const clerkPublishableKeySchema = z
  .string()
  .regex(
    /^pk_(test|live)_[A-Za-z0-9+/=_-]+$/,
    "must be a Clerk publishable key (pk_test_ or pk_live_)",
  );

export const clerkSecretKeySchema = z
  .string()
  .regex(/^sk_(test|live)_[A-Za-z0-9]+$/, "must be a Clerk secret key (sk_test_ or sk_live_)");

export const supabaseUrlSchema = z
  .url({ protocol: /^https$/, error: "must be an https URL" })
  .regex(/^https:\/\/[^/?#\s]+\/?$/, "must be the base project URL without a path (no /rest/v1)");

/**
 * Only the new-style publishable key is accepted for client use.
 * Secret keys (`sb_secret_`) and legacy JWT keys are rejected so a privileged
 * key can never be configured as a public value by mistake.
 */
export const supabasePublishableKeySchema = z
  .string()
  .regex(/^sb_publishable_[A-Za-z0-9_-]+$/, "must be a Supabase publishable key (sb_publishable_)");

export const webPublicEnvSchema = z.object({
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: clerkPublishableKeySchema,
  NEXT_PUBLIC_SUPABASE_URL: supabaseUrlSchema,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: supabasePublishableKeySchema,
});
export type WebPublicEnv = z.infer<typeof webPublicEnvSchema>;

export const webServerEnvSchema = z.object({
  CLERK_SECRET_KEY: clerkSecretKeySchema,
});
export type WebServerEnv = z.infer<typeof webServerEnvSchema>;

export const mobilePublicEnvSchema = z.object({
  EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY: clerkPublishableKeySchema,
  EXPO_PUBLIC_SUPABASE_URL: supabaseUrlSchema,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: supabasePublishableKeySchema,
});
export type MobilePublicEnv = z.infer<typeof mobilePublicEnvSchema>;

export type EnvParseResult<T> = { success: true; data: T } | { success: false; problems: string[] };

/**
 * Validates environment values and returns problems as `NAME: reason`
 * strings. Values are never included in the output.
 */
export function parseEnv<Schema extends z.ZodType>(
  schema: Schema,
  values: Record<string, string | undefined>,
): EnvParseResult<z.infer<Schema>> {
  const normalized = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value === "" ? undefined : value]),
  );
  const result = schema.safeParse(normalized);
  if (result.success) return { success: true, data: result.data };

  const problems = result.error.issues.map((issue) => {
    const name = issue.path.join(".") || "(root)";
    const reason = issue.code === "invalid_type" ? "is missing" : issue.message;
    return `${name}: ${reason}`;
  });
  return { success: false, problems };
}

/** Clerk development instances use `pk_test_` keys. */
export function isClerkDevelopmentKey(publishableKey: string): boolean {
  return publishableKey.startsWith("pk_test_");
}
