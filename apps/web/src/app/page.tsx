import { APP_NAME, APP_TAGLINE } from "@campvia/shared";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { CheckList } from "@/components/check-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getConfigurationChecks } from "@/lib/foundation-status";

export const metadata: Metadata = { title: "Development status" };

/**
 * Phase 0 development status page. Not the product home page or dashboard;
 * those are designed in Phase 1.
 */
export default function HomePage() {
  return (
    <>
      <section className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight">{APP_NAME}</h1>
        <p className="text-lg text-muted-foreground">{APP_TAGLINE}</p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Phase 0 foundation status</CardTitle>
          <CardDescription>
            Development diagnostics only. Values are checked on the server; no keys are shown.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<p className="text-sm text-muted-foreground">Checking…</p>}>
            <RuntimeChecks />
          </Suspense>
        </CardContent>
      </Card>
    </>
  );
}

async function RuntimeChecks() {
  // Read configuration at request time so the page reflects the running server.
  await connection();
  return <CheckList checks={getConfigurationChecks()} />;
}
