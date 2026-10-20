"use client";

import { DEV_SMOKE_TEST_NOTE_MAX_LENGTH } from "@campvia/validation";
import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { createSmokeTestAction, deleteSmokeTestAction } from "./actions";

export function CreateSmokeTestForm() {
  const [state, formAction, pending] = useActionState(createSmokeTestAction, { error: null });

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <Label htmlFor="note">Test note</Label>
      <div className="flex gap-2">
        <Input
          id="note"
          name="note"
          required
          maxLength={DEV_SMOKE_TEST_NOTE_MAX_LENGTH}
          placeholder="e.g. web smoke test"
          autoComplete="off"
        />
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </div>
      {state.error ? (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}

export function DeleteSmokeTestButton({ id }: { id: string }) {
  return (
    <form action={deleteSmokeTestAction}>
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="ghost" size="sm" aria-label="Delete test record">
        Delete
      </Button>
    </form>
  );
}
