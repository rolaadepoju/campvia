"use server";

import { auth } from "@clerk/nextjs/server";
import { createDevSmokeTest, DatabaseRequestError, deleteDevSmokeTest } from "@campvia/database";
import { devSmokeTestIdSchema, devSmokeTestNoteSchema } from "@campvia/validation";
import { refresh } from "next/cache";

import { createServerSupabaseClient } from "@/lib/supabase-server";

export interface SmokeTestActionState {
  error: string | null;
}

/**
 * Server Actions authorize themselves: the proxy is not relied on.
 * The user ID is never read from the form; ownership comes from the verified
 * Clerk session token and is enforced again by Supabase RLS.
 */
export async function createSmokeTestAction(
  _previous: SmokeTestActionState,
  formData: FormData,
): Promise<SmokeTestActionState> {
  const { userId } = await auth();
  if (!userId) return { error: "You must be signed in." };

  const note = devSmokeTestNoteSchema.safeParse(formData.get("note"));
  if (!note.success) return { error: note.error.issues[0]?.message ?? "Invalid note." };

  try {
    await createDevSmokeTest(createServerSupabaseClient(), note.data);
  } catch (error) {
    return { error: describe(error) };
  }
  refresh();
  return { error: null };
}

export async function deleteSmokeTestAction(formData: FormData): Promise<void> {
  const { userId } = await auth();
  if (!userId) return;

  const id = devSmokeTestIdSchema.safeParse(formData.get("id"));
  if (!id.success) return;

  await deleteDevSmokeTest(createServerSupabaseClient(), id.data);
  refresh();
}

function describe(error: unknown): string {
  return error instanceof DatabaseRequestError ? error.message : "Unexpected database error.";
}
