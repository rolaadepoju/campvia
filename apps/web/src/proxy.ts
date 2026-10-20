import { clerkMiddleware } from "@clerk/nextjs/server";
import { parseEnv, webServerEnvSchema } from "@campvia/validation";
import { NextResponse } from "next/server";

import { clerkPublicEnv } from "@/lib/env";

// Evaluated here rather than via `server-only` modules, which are not
// guaranteed to load in the proxy runtime.
const isClerkConfigured =
  clerkPublicEnv.success &&
  parseEnv(webServerEnvSchema, { CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY }).success;

/**
 * Establishes the Clerk auth context for each request. Authorization is NOT
 * done here by path matching: every protected page, layout, Route Handler
 * and Server Action verifies the session itself (resource-based checks, as
 * recommended by Clerk and Next.js).
 */
export default isClerkConfigured ? clerkMiddleware() : () => NextResponse.next();

export const config = {
  matcher: [
    // Skip Next.js internals and static files unless found in search params.
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
