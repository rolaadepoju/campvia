-- =============================================================================
-- Campvia Phase 0: development-only identity / RLS smoke-test table
-- =============================================================================
-- Purpose
--   Verify the Clerk -> Supabase third-party auth integration end to end:
--   verified identity (`sub` claim), ownership-based RLS, persistence, and
--   denial of anonymous and cross-user access.
--
-- Scope
--   DEVELOPMENT ONLY. This is not a product feature and must never hold real
--   student data. Drop it before the Texas Tech beta
--   (see supabase/rollbacks/20261020000100_phase0_dev_smoke_tests.down.sql).
--
-- Identity model
--   Clerk user IDs are strings such as `user_2abc...`, not Supabase Auth
--   UUIDs, so ownership columns are `text`. The owner is always taken from
--   the verified token (`auth.jwt() ->> 'sub'`), never from client input.
--
-- Safety
--   Additive only: creates one new table. No existing objects are altered or
--   dropped. RLS is enabled explicitly (not relying on automatic RLS), and
--   privileges are granted explicitly because automatic table exposure is
--   disabled on campvia-dev.
-- =============================================================================

create table public.dev_smoke_tests (
  id uuid primary key default gen_random_uuid(),
  user_id text not null default (auth.jwt() ->> 'sub'),
  note text not null,
  created_at timestamptz not null default now(),
  constraint dev_smoke_tests_user_id_not_blank check (char_length(user_id) between 1 and 255),
  constraint dev_smoke_tests_note_length check (char_length(btrim(note)) between 1 and 200)
);

comment on table public.dev_smoke_tests is
  'DEVELOPMENT ONLY (Phase 0). Verifies Clerk third-party auth, RLS ownership and persistence. No real student data. Remove before beta.';
comment on column public.dev_smoke_tests.user_id is
  'Clerk user ID from the verified session token sub claim.';

create index dev_smoke_tests_user_id_created_at_idx
  on public.dev_smoke_tests (user_id, created_at desc);

-- Row Level Security -----------------------------------------------------------
alter table public.dev_smoke_tests enable row level security;

-- Privileges: nothing for anon; select/insert/delete only for authenticated.
-- No UPDATE privilege: smoke-test records are immutable.
revoke all on table public.dev_smoke_tests from public, anon, authenticated;
grant select, insert, delete on table public.dev_smoke_tests to authenticated;

-- `(select auth.jwt() ->> 'sub')` is evaluated once per statement (initPlan),
-- as recommended by Supabase for RLS performance.
create policy dev_smoke_tests_select_own
  on public.dev_smoke_tests
  for select
  to authenticated
  using (user_id = (select auth.jwt() ->> 'sub'));

create policy dev_smoke_tests_insert_own
  on public.dev_smoke_tests
  for insert
  to authenticated
  with check (user_id = (select auth.jwt() ->> 'sub'));

create policy dev_smoke_tests_delete_own
  on public.dev_smoke_tests
  for delete
  to authenticated
  using (user_id = (select auth.jwt() ->> 'sub'));
