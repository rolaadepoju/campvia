// End-to-end check of web server-side authentication and Supabase authorization.
//
// Requires a running Campvia web server with Clerk configured, and
// packages/database/.env.test.local. DEVELOPMENT ONLY. Uses the two Clerk
// Development test users; never prints keys or tokens.
//
// Usage: BASE_URL=http://localhost:3000 pnpm --filter @campvia/database check:web-auth

import { existsSync } from "node:fs";

import { createClerkClient } from "@clerk/backend";

import { createCampviaSupabaseClient } from "../dist/index.js";

const envFile = new URL("../.env.test.local", import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

const env = process.env;
const required = [
  "SUPABASE_URL",
  "SUPABASE_PUBLISHABLE_KEY",
  "CLERK_SECRET_KEY",
  "CLERK_TEST_USER_A_ID",
  "CLERK_TEST_USER_B_ID",
];
const missing = required.filter((name) => !env[name]);
if (missing.length) {
  console.log(`NOT VERIFIED: missing ${missing.join(", ")} in packages/database/.env.test.local`);
  process.exit(1);
}
if (!env.CLERK_SECRET_KEY.startsWith("sk_test_")) {
  console.log("Refusing to run: CLERK_SECRET_KEY must be a development (sk_test_) key");
  process.exit(1);
}

const baseUrl = (env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const clerk = createClerkClient({ secretKey: env.CLERK_SECRET_KEY });
const marker = `web-auth-check ${new Date().toISOString()}`;
const sessions = [];
const results = [];
const record = (name, ok, detail = "") => results.push({ name, ok, detail });

async function tokenFor(userId) {
  const session = await clerk.sessions.createSession({ userId });
  sessions.push(session.id);
  return async () => (await clerk.sessions.getToken(session.id)).jwt;
}

async function devPage(getToken) {
  const headers = getToken ? { Authorization: `Bearer ${await getToken()}` } : {};
  const response = await fetch(`${baseUrl}/dev`, { headers, redirect: "manual" });
  return { status: response.status, body: await response.text() };
}

let ownerClient;
try {
  const tokenA = await tokenFor(env.CLERK_TEST_USER_A_ID);
  const tokenB = await tokenFor(env.CLERK_TEST_USER_B_ID);
  ownerClient = createCampviaSupabaseClient({
    supabaseUrl: env.SUPABASE_URL,
    supabasePublishableKey: env.SUPABASE_PUBLISHABLE_KEY,
    getAccessToken: tokenA,
  });

  const { error: insertError } = await ownerClient
    .from("dev_smoke_tests")
    .insert({ note: `${marker} A` });
  record("Student A inserts a tagged note via Supabase", !insertError, insertError?.code ?? "");

  const a = await devPage(tokenA);
  record("Student A: /dev renders the signed-in view", a.body.includes("Signed-in Clerk user"));
  record(
    "Student A: server verifies Student A's identity",
    a.body.includes(env.CLERK_TEST_USER_A_ID),
  );
  record(
    "Student A: session carries the Supabase role claim",
    /role = (&quot;|")authenticated/.test(a.body),
  );
  record("Student A: server-side Supabase query returns A's note", a.body.includes(`${marker} A`));
  record("Student A: no database error shown", !/failed \(\w+\)/.test(a.body));

  const b = await devPage(tokenB);
  record("Student B: /dev renders the signed-in view", b.body.includes("Signed-in Clerk user"));
  record(
    "Student B: server verifies Student B's identity",
    b.body.includes(env.CLERK_TEST_USER_B_ID),
  );
  record("Student B: cannot see Student A's note", !b.body.includes(`${marker} A`));
  record("Student B: does not see Student A's ID", !b.body.includes(env.CLERK_TEST_USER_A_ID));

  const anon = await devPage(null);
  record("Signed out: no signed-in view", !anon.body.includes("Signed-in Clerk user"));
  record("Signed out: no database content", !anon.body.includes(marker));
  record(
    "Signed out: redirected to sign-in",
    anon.body.includes("NEXT_REDIRECT") && anon.body.includes("/sign-in"),
  );

  const forged = await devPage(async () =>
    [
      "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9",
      Buffer.from(
        JSON.stringify({ sub: env.CLERK_TEST_USER_A_ID, role: "authenticated" }),
      ).toString("base64url"),
      "invalid",
    ].join("."),
  );
  record("Forged token: no signed-in view", !forged.body.includes("Signed-in Clerk user"));
  record("Forged token: no database content", !forged.body.includes(marker));
} catch (error) {
  record(
    "check completed without errors",
    false,
    error instanceof Error ? error.message : "unknown error",
  );
} finally {
  if (ownerClient) {
    await ownerClient.from("dev_smoke_tests").delete().like("note", `${marker}%`);
  }
  for (const id of sessions) await clerk.sessions.revokeSession(id).catch(() => undefined);
}

let failed = 0;
for (const result of results) {
  if (!result.ok) failed += 1;
  console.log(
    `${result.ok ? "PASS" : "FAIL"}  ${result.name}${result.detail ? `  (${result.detail})` : ""}`,
  );
}
console.log(
  `\n${results.length - failed}/${results.length} web auth checks passed against ${baseUrl}`,
);
process.exit(failed ? 1 : 0);
