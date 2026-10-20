import { auth } from "@clerk/nextjs/server";
import { DatabaseRequestError, listOwnDevSmokeTests, type DevSmokeTest } from "@campvia/database";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

import { CheckList } from "@/components/check-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isClerkConfigured, isSupabaseConfigured } from "@/lib/foundation-status";
import { createServerSupabaseClient } from "@/lib/supabase-server";

import { CreateSmokeTestForm, DeleteSmokeTestButton } from "./smoke-test-forms";

export const metadata: Metadata = { title: "Dev check" };

// See ./layout.tsx: signed-out visits redirect, which instant validation cannot validate.
export const instant = false;

/**
 * DEVELOPMENT ONLY: verifies Clerk session handling and the Clerk → Supabase
 * RLS path from the web server. Guarded by ./layout.tsx; each section and
 * Server Action re-verifies the session.
 */
export default function DevCheckPage() {
  // Layouts and pages render in parallel, so the page guards itself too.
  if (!isClerkConfigured) notFound();

  return (
    <>
      <section className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-bold">Development check</h1>
        <p className="text-muted-foreground">
          Phase 0 diagnostics for authentication and database access. Test data only. Do not enter
          real student information.
        </p>
      </section>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Verifying session…</p>}>
        <IdentityCard />
      </Suspense>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Querying Supabase…</p>}>
        <DatabaseCard />
      </Suspense>
    </>
  );
}

async function IdentityCard() {
  const { userId, sessionClaims } = await auth();
  if (!userId) redirect("/sign-in");

  const roleClaim = (sessionClaims as Record<string, unknown> | null)?.["role"];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Clerk session</CardTitle>
        <CardDescription>Verified on the server with auth().</CardDescription>
      </CardHeader>
      <CardContent>
        <CheckList
          checks={[
            {
              id: "clerk-user",
              label: "Signed-in Clerk user",
              status: "pass",
              detail: userId,
            },
            {
              id: "role-claim",
              label: 'Session token "role" claim for Supabase',
              status: roleClaim === "authenticated" ? "pass" : "fail",
              detail:
                roleClaim === "authenticated"
                  ? 'role = "authenticated"'
                  : "Missing. Activate Clerk's Supabase integration in the Clerk dashboard.",
            },
          ]}
        />
      </CardContent>
    </Card>
  );
}

async function DatabaseCard() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  if (!isSupabaseConfigured) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Supabase</CardTitle>
          <CardDescription>Not configured. Add the Supabase values to .env.local.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  let rows: DevSmokeTest[] = [];
  let failure: string | null = null;
  try {
    rows = await listOwnDevSmokeTests(createServerSupabaseClient());
  } catch (error) {
    failure =
      error instanceof DatabaseRequestError
        ? error.message
        : "Unexpected error while querying Supabase.";
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Supabase RLS smoke test</CardTitle>
        <CardDescription>
          Reads and writes the development-only <code>dev_smoke_tests</code> table as the signed-in
          user. Only your own records are returned.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {failure ? (
          <p role="alert" className="text-sm text-destructive">
            {failure}
          </p>
        ) : (
          <>
            <CreateSmokeTestForm />
            {rows.length === 0 ? (
              <p className="text-sm text-muted-foreground">No records yet.</p>
            ) : (
              <ul className="flex flex-col divide-y">
                {rows.map((row) => (
                  <li key={row.id} className="flex items-center justify-between gap-4 py-2">
                    <div className="min-w-0">
                      <p className="break-words">{row.note}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(row.created_at).toISOString()} · owner {row.user_id}
                      </p>
                    </div>
                    <DeleteSmokeTestButton id={row.id} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
