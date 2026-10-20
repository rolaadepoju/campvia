import { devSmokeTestIdSchema, devSmokeTestNoteSchema } from "@campvia/validation";

import type { CampviaSupabaseClient } from "./client.js";
import type { Database } from "./database.types.js";

/**
 * DEVELOPMENT ONLY. Helpers for the Phase 0 `dev_smoke_tests` table, which
 * exists solely to verify Clerk → Supabase identity, RLS ownership, and
 * persistence. Not a product feature; remove with the table before beta.
 *
 * None of these functions accept a user ID. Ownership comes from the verified
 * Clerk `sub` claim (column default + RLS), never from client input.
 */

export type DevSmokeTest = Database["public"]["Tables"]["dev_smoke_tests"]["Row"];

const COLUMNS = "id, user_id, note, created_at";

export class DatabaseRequestError extends Error {
  readonly code: string | undefined;

  constructor(operation: string, error: { code?: string; message: string }) {
    super(`${operation} failed${error.code ? ` (${error.code})` : ""}: ${error.message}`);
    this.name = "DatabaseRequestError";
    this.code = error.code;
  }
}

export async function listOwnDevSmokeTests(
  client: CampviaSupabaseClient,
  limit = 20,
): Promise<DevSmokeTest[]> {
  const { data, error } = await client
    .from("dev_smoke_tests")
    .select(COLUMNS)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new DatabaseRequestError("List smoke tests", error);
  return data;
}

export async function createDevSmokeTest(
  client: CampviaSupabaseClient,
  note: string,
): Promise<DevSmokeTest> {
  const validNote = devSmokeTestNoteSchema.parse(note);
  const { data, error } = await client
    .from("dev_smoke_tests")
    .insert({ note: validNote })
    .select(COLUMNS)
    .single();
  if (error) throw new DatabaseRequestError("Create smoke test", error);
  return data;
}

/** Returns the number of rows deleted (0 when the row is not the caller's). */
export async function deleteDevSmokeTest(
  client: CampviaSupabaseClient,
  id: string,
): Promise<number> {
  const validId = devSmokeTestIdSchema.parse(id);
  const { data, error } = await client
    .from("dev_smoke_tests")
    .delete()
    .eq("id", validId)
    .select("id");
  if (error) throw new DatabaseRequestError("Delete smoke test", error);
  return data.length;
}
