import { z } from "zod";

/**
 * Input for the Phase 0 development-only `dev_smoke_tests` table.
 * Mirrors the database CHECK constraint (1–200 characters after trimming).
 */
export const DEV_SMOKE_TEST_NOTE_MAX_LENGTH = 200;

export const devSmokeTestNoteSchema = z
  .string()
  .trim()
  .min(1, "Note is required")
  .max(
    DEV_SMOKE_TEST_NOTE_MAX_LENGTH,
    `Note must be ${DEV_SMOKE_TEST_NOTE_MAX_LENGTH} characters or fewer`,
  );

export const devSmokeTestIdSchema = z.uuid();
