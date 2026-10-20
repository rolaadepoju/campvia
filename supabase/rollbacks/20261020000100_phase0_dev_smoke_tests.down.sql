-- Rollback for supabase/migrations/20261020000100_phase0_dev_smoke_tests.sql
--
-- DESTRUCTIVE: drops the development-only smoke-test table and any test rows.
-- It is NOT a migration and is never applied automatically. Run only with
-- explicit product-owner approval, against campvia-dev, e.g. in the Supabase
-- SQL editor. After running, also remove the migration from the history:
--   pnpm exec supabase migration repair --status reverted 20261020000100

drop table if exists public.dev_smoke_tests;
