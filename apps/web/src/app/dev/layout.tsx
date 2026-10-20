import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { isClerkConfigured } from "@/lib/foundation-status";

// Development-only, auth-gated diagnostics: signed-out visits redirect, which
// instant-navigation validation cannot validate. Opt out of that feedback.
export const instant = false;

/**
 * Guards every /dev route. Nothing below renders unless a verified Clerk
 * session exists; without Clerk keys the route does not exist (404).
 */
export default function DevLayout({ children }: LayoutProps<"/dev">) {
  if (!isClerkConfigured) notFound();
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Verifying session…</p>}>
      <RequireSignedIn>{children}</RequireSignedIn>
    </Suspense>
  );
}

async function RequireSignedIn({ children }: { children: React.ReactNode }) {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) return redirectToSignIn();
  return children;
}
