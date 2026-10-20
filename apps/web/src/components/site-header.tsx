import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { APP_NAME } from "@campvia/shared";
import Link from "next/link";
import { Suspense } from "react";

import { buttonVariants } from "@/components/ui/button";

export function SiteHeader({ authEnabled }: { authEnabled: boolean }) {
  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-4 px-4">
        <Link href="/" className="font-heading text-lg font-bold tracking-tight text-primary">
          {APP_NAME}
        </Link>
        <nav aria-label="Development" className="flex items-center gap-2">
          <Link href="/dev" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            Dev check
          </Link>
          {authEnabled ? (
            // The server-side <Show> reads the request, so it streams in behind a
            // boundary and the rest of the header stays in the static shell.
            <Suspense fallback={<span className="inline-block h-8 w-16" aria-hidden />}>
              <AuthControls />
            </Suspense>
          ) : (
            <span className="text-sm text-muted-foreground">Auth not configured</span>
          )}
        </nav>
      </div>
    </header>
  );
}

function AuthControls() {
  return (
    <>
      <Show when="signed-out">
        <SignInButton>
          <button type="button" className={buttonVariants({ size: "sm" })}>
            Sign in
          </button>
        </SignInButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </>
  );
}
