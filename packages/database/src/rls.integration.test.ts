/**
 * RLS integration test: Clerk third-party auth → Supabase `dev_smoke_tests`.
 *
 * Runs against the hosted campvia-dev project and the Clerk DEVELOPMENT
 * instance only. It creates short-lived Clerk sessions for two pre-existing
 * test users, exercises ownership rules, then deletes its rows and revokes
 * its sessions. No real student data is used.
 *
 * Configuration: packages/database/.env.test.local (see .env.test.example).
 * When configuration is missing, the suite is skipped and the result must be
 * reported as NOT VERIFIED.
 */
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { createClerkClient } from "@clerk/backend";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createCampviaSupabaseClient, type CampviaSupabaseClient } from "./client.js";
import { createDevSmokeTest, deleteDevSmokeTest, listOwnDevSmokeTests } from "./dev-smoke-tests.js";

const envFile = fileURLToPath(new URL("../.env.test.local", import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

const REQUIRED = [
  "SUPABASE_URL",
  "SUPABASE_PUBLISHABLE_KEY",
  "CLERK_SECRET_KEY",
  "CLERK_TEST_USER_A_ID",
  "CLERK_TEST_USER_B_ID",
] as const;
const missing = REQUIRED.filter((name) => !process.env[name]);
const configured = missing.length === 0;

if (!configured) {
  console.warn(
    `[rls.integration] NOT VERIFIED: skipped, missing ${missing.join(", ")} in packages/database/.env.test.local`,
  );
}

const env = (name: (typeof REQUIRED)[number]) => process.env[name] ?? "";

describe.skipIf(!configured)("RLS: dev_smoke_tests ownership via Clerk session tokens", () => {
  const clerk = createClerkClient({ secretKey: env("CLERK_SECRET_KEY") });
  const sessionIds: string[] = [];
  const createdIds: string[] = [];
  let userA: CampviaSupabaseClient;
  let userB: CampviaSupabaseClient;
  let anon: CampviaSupabaseClient;
  const marker = `rls-integration ${new Date().toISOString()}`;

  const clientFor = (getAccessToken: () => Promise<string | null>) =>
    createCampviaSupabaseClient({
      supabaseUrl: env("SUPABASE_URL"),
      supabasePublishableKey: env("SUPABASE_PUBLISHABLE_KEY"),
      getAccessToken,
    });

  const sessionClient = async (userId: string) => {
    const session = await clerk.sessions.createSession({ userId });
    sessionIds.push(session.id);
    // Fetch a fresh token per request; Clerk session tokens are short-lived.
    return clientFor(async () => (await clerk.sessions.getToken(session.id)).jwt);
  };

  beforeAll(async () => {
    if (!env("CLERK_SECRET_KEY").startsWith("sk_test_")) {
      throw new Error("Refusing to run: CLERK_SECRET_KEY must be a development (sk_test_) key");
    }
    if (env("CLERK_TEST_USER_A_ID") === env("CLERK_TEST_USER_B_ID")) {
      throw new Error("CLERK_TEST_USER_A_ID and CLERK_TEST_USER_B_ID must be different users");
    }
    userA = await sessionClient(env("CLERK_TEST_USER_A_ID"));
    userB = await sessionClient(env("CLERK_TEST_USER_B_ID"));
    anon = clientFor(async () => null);
  });

  // Runs even when tests fail. Removes every row tagged with this run's
  // marker (including any that a broken policy might have let through), then
  // revokes the Clerk sessions created for this run.
  afterAll(async () => {
    for (const client of [userA, userB]) {
      if (!client) continue;
      await client
        .from("dev_smoke_tests")
        .delete()
        .like("note", `${marker}%`)
        .then(
          () => undefined,
          () => undefined,
        );
    }
    for (const id of sessionIds) await clerk.sessions.revokeSession(id).catch(() => undefined);
  });

  it("lets an authenticated user create a record owned by their verified Clerk ID", async () => {
    const row = await createDevSmokeTest(userA, `${marker} A`);
    createdIds.push(row.id);
    expect(row.user_id).toBe(env("CLERK_TEST_USER_A_ID"));
    expect(row.note).toBe(`${marker} A`);
  });

  it("persists the record and returns it to its owner", async () => {
    const rows = await listOwnDevSmokeTests(userA, 50);
    expect(rows.map((row) => row.id)).toContain(createdIds[0]);
    expect(rows.every((row) => row.user_id === env("CLERK_TEST_USER_A_ID"))).toBe(true);
  });

  it("hides the record from a different user", async () => {
    const rows = await listOwnDevSmokeTests(userB, 50);
    expect(rows.map((row) => row.id)).not.toContain(createdIds[0]);
    expect(rows.every((row) => row.user_id === env("CLERK_TEST_USER_B_ID"))).toBe(true);
  });

  it("prevents a different user from deleting the record", async () => {
    const deleted = await deleteDevSmokeTest(userB, createdIds[0] ?? "");
    expect(deleted).toBe(0);
    const rows = await listOwnDevSmokeTests(userA, 50);
    expect(rows.map((row) => row.id)).toContain(createdIds[0]);
  });

  it("rejects an insert that claims another user's ID", async () => {
    const { error } = await userB
      .from("dev_smoke_tests")
      .insert({ note: `${marker} spoof`, user_id: env("CLERK_TEST_USER_A_ID") });
    expect(error?.code).toBe("42501");
  });

  it("rejects updates (no update grant or policy)", async () => {
    const { error } = await userA
      .from("dev_smoke_tests")
      .update({ note: `${marker} edited` })
      .eq("id", createdIds[0] ?? "");
    expect(error?.code).toBe("42501");
    const rows = await listOwnDevSmokeTests(userA, 50);
    expect(rows.find((row) => row.id === createdIds[0])?.note).toBe(`${marker} A`);
  });

  it("denies unauthenticated reads and writes", async () => {
    const read = await anon.from("dev_smoke_tests").select("id").limit(1);
    expect(read.error?.code).toBe("42501");
    const write = await anon.from("dev_smoke_tests").insert({ note: `${marker} anon` });
    expect(write.error?.code).toBe("42501");
  });

  it("rejects a forged token that is not signed by Clerk", async () => {
    const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
    const forged = [
      encode({ alg: "RS256", typ: "JWT" }),
      encode({
        sub: env("CLERK_TEST_USER_A_ID"),
        role: "authenticated",
        exp: Math.floor(Date.now() / 1000) + 300,
      }),
      "invalid-signature",
    ].join(".");
    const forgedClient = clientFor(async () => forged);
    const { data, error } = await forgedClient.from("dev_smoke_tests").select("id");
    expect(data ?? []).toHaveLength(0);
    expect(error).not.toBeNull();
  });

  it("lets the owner delete their own record", async () => {
    const id = createdIds.shift() ?? "";
    expect(await deleteDevSmokeTest(userA, id)).toBe(1);
  });
});
