/**
 * Local migration and RLS test. Applies every file in supabase/migrations/ to
 * an in-memory Postgres (PGlite) with stand-ins for Supabase's `anon` and
 * `authenticated` roles and `auth.jwt()`, then exercises the policies.
 *
 * This validates the SQL without touching the hosted database. The hosted
 * behavior (real Clerk tokens through PostgREST) is covered by
 * rls.integration.test.ts.
 */
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { PGlite, type Transaction } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const migrationsDir = fileURLToPath(new URL("../../../supabase/migrations/", import.meta.url));
const migrationFiles = readdirSync(migrationsDir)
  .filter((name) => name.endsWith(".sql"))
  .sort();

const USER_A = "user_test_student_a";
const USER_B = "user_test_student_b";

/** Minimal Supabase environment: roles, auth.jwt(), and worst-case default grants. */
const SUPABASE_STANDINS = `
  create role anon nologin;
  create role authenticated nologin;
  create schema auth;
  create function auth.jwt() returns jsonb language sql stable as $$
    select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb
  $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.jwt() to anon, authenticated;
  grant usage on schema public to anon, authenticated;
  -- Worst case: what Supabase grants when automatic table exposure is ON.
  -- The migration must revoke these itself.
  alter default privileges in schema public grant all on tables to anon, authenticated;
`;

let db: PGlite;

async function as<T>(
  role: "anon" | "authenticated",
  sub: string | null,
  run: (tx: Transaction) => Promise<T>,
): Promise<T> {
  return db.transaction(async (tx) => {
    await tx.exec(`set local role ${role}`);
    const claims = sub ? { sub, role } : { role };
    await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(claims)]);
    return run(tx);
  });
}

async function errorCode(promise: Promise<unknown>): Promise<string | undefined> {
  try {
    await promise;
    return undefined;
  } catch (error) {
    return (error as { code?: string }).code;
  }
}

beforeAll(async () => {
  db = new PGlite();
  await db.exec(SUPABASE_STANDINS);
  for (const file of migrationFiles) {
    await db.exec(readFileSync(`${migrationsDir}${file}`, "utf8"));
  }
});

afterAll(async () => {
  await db?.close();
});

describe("migration files", () => {
  it("exist and apply cleanly in order", () => {
    expect(migrationFiles).toContain("20261020000100_phase0_dev_smoke_tests.sql");
  });

  it.each(migrationFiles)("%s contains no destructive or privilege-escalating SQL", (file) => {
    const sql = readFileSync(`${migrationsDir}${file}`, "utf8")
      .replace(/--.*$/gm, "")
      .toLowerCase();
    expect(sql).not.toMatch(/\bdrop\s/);
    expect(sql).not.toMatch(/\btruncate\b/);
    expect(sql).not.toMatch(/\bdelete\s+from\b/);
    expect(sql).not.toMatch(/disable\s+row\s+level\s+security/);
    expect(sql).not.toMatch(/\bsecurity\s+definer\b/);
    expect(sql).not.toMatch(/\balter\s+role\b/);
    expect(sql).not.toMatch(/\bservice_role\b/);
  });
});

describe("dev_smoke_tests schema", () => {
  it("has RLS enabled", async () => {
    const { rows } = await db.query<{ relrowsecurity: boolean }>(
      "select relrowsecurity from pg_class where oid = 'public.dev_smoke_tests'::regclass",
    );
    expect(rows[0]?.relrowsecurity).toBe(true);
  });

  it("stores the owner as text defaulting to the verified sub claim", async () => {
    const { rows } = await db.query<{ data_type: string; column_default: string }>(
      `select data_type, column_default from information_schema.columns
       where table_schema = 'public' and table_name = 'dev_smoke_tests' and column_name = 'user_id'`,
    );
    expect(rows[0]?.data_type).toBe("text");
    expect(rows[0]?.column_default).toContain("auth.jwt()");
    expect(rows[0]?.column_default).toContain("sub");
  });

  it("defines only authenticated select/insert/delete policies", async () => {
    const { rows } = await db.query<{ cmd: string; roles: string }>(
      "select cmd, roles::text as roles from pg_policies where tablename = 'dev_smoke_tests' order by cmd",
    );
    expect(rows.map((row) => row.cmd)).toEqual(["DELETE", "INSERT", "SELECT"]);
    expect(rows.every((row) => row.roles === "{authenticated}")).toBe(true);
  });

  it("grants nothing to anon and no UPDATE to authenticated", async () => {
    const { rows } = await db.query<{ grantee: string; privilege_type: string }>(
      `select grantee, privilege_type from information_schema.role_table_grants
       where table_schema = 'public' and table_name = 'dev_smoke_tests'
         and grantee in ('anon', 'authenticated') order by grantee, privilege_type`,
    );
    expect(rows.filter((row) => row.grantee === "anon")).toEqual([]);
    expect(
      rows.filter((row) => row.grantee === "authenticated").map((r) => r.privilege_type),
    ).toEqual(["DELETE", "INSERT", "SELECT"]);
  });
});

describe("dev_smoke_tests RLS behavior", () => {
  let rowA: string;

  it("lets Student A insert a row owned by their verified ID", async () => {
    const { rows } = await as("authenticated", USER_A, (tx) =>
      tx.query<{ id: string; user_id: string }>(
        "insert into public.dev_smoke_tests (note) values ('A note') returning id, user_id",
      ),
    );
    rowA = rows[0]?.id ?? "";
    expect(rows[0]?.user_id).toBe(USER_A);
  });

  it("returns the row to Student A", async () => {
    const { rows } = await as("authenticated", USER_A, (tx) =>
      tx.query<{ id: string }>("select id from public.dev_smoke_tests"),
    );
    expect(rows.map((row) => row.id)).toEqual([rowA]);
  });

  it("hides the row from Student B", async () => {
    const { rows } = await as("authenticated", USER_B, (tx) =>
      tx.query("select id from public.dev_smoke_tests"),
    );
    expect(rows).toEqual([]);
  });

  it("prevents Student B from deleting it", async () => {
    const { affectedRows } = await as("authenticated", USER_B, (tx) =>
      tx.query("delete from public.dev_smoke_tests where id = $1", [rowA]),
    );
    expect(affectedRows).toBe(0);
  });

  it("rejects Student B inserting a row that claims Student A's ID", async () => {
    const code = await errorCode(
      as("authenticated", USER_B, (tx) =>
        tx.query("insert into public.dev_smoke_tests (note, user_id) values ('spoof', $1)", [
          USER_A,
        ]),
      ),
    );
    expect(code).toBe("42501");
  });

  it("rejects updates, even by the owner", async () => {
    const code = await errorCode(
      as("authenticated", USER_A, (tx) =>
        tx.query("update public.dev_smoke_tests set note = 'edited' where id = $1", [rowA]),
      ),
    );
    expect(code).toBe("42501");
  });

  it("denies anonymous reads and writes", async () => {
    expect(
      await errorCode(as("anon", null, (tx) => tx.query("select id from public.dev_smoke_tests"))),
    ).toBe("42501");
    expect(
      await errorCode(
        as("anon", null, (tx) =>
          tx.query("insert into public.dev_smoke_tests (note) values ('anon')"),
        ),
      ),
    ).toBe("42501");
  });

  it("denies an authenticated role without a sub claim", async () => {
    const { rows } = await as("authenticated", null, (tx) =>
      tx.query("select id from public.dev_smoke_tests"),
    );
    expect(rows).toEqual([]);
    const code = await errorCode(
      as("authenticated", null, (tx) =>
        tx.query("insert into public.dev_smoke_tests (note) values ('no sub')"),
      ),
    );
    // RLS WITH CHECK runs before the NOT NULL constraint, so RLS rejects it first.
    expect(code).toBe("42501");
  });

  it("enforces the note length constraint", async () => {
    const blank = await errorCode(
      as("authenticated", USER_A, (tx) =>
        tx.query("insert into public.dev_smoke_tests (note) values ('   ')"),
      ),
    );
    const tooLong = await errorCode(
      as("authenticated", USER_A, (tx) =>
        tx.query("insert into public.dev_smoke_tests (note) values ($1)", ["a".repeat(201)]),
      ),
    );
    expect(blank).toBe("23514");
    expect(tooLong).toBe("23514");
  });

  it("lets Student A delete their own row", async () => {
    const { affectedRows } = await as("authenticated", USER_A, (tx) =>
      tx.query("delete from public.dev_smoke_tests where id = $1", [rowA]),
    );
    expect(affectedRows).toBe(1);
  });
});
