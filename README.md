# Campvia

**Your college life, figured out.**

Private monorepo for the Campvia web and mobile applications. Product documentation lives in the
Obsidian vault at `COLLEGEPLANNER/`; verified progress is tracked in `PROJECT_STATE.md`; rules for
AI-assisted development are in `CLAUDE.md`.

> Current stage: **Phase 0 — Project Foundation**. The apps contain development diagnostics only,
> not product features.

## Repository layout

| Path                  | Purpose                                                                       |
| --------------------- | ----------------------------------------------------------------------------- |
| `apps/web`            | Next.js 16 (App Router, Cache Components), Tailwind CSS v4, shadcn/ui, Clerk  |
| `apps/mobile`         | Expo SDK 57 (React Native 0.86), Expo Router, NativeWind v4, Clerk            |
| `packages/shared`     | Platform-neutral constants and types (brand, diagnostic check types)          |
| `packages/validation` | Zod schemas for trust boundaries (environment variables, user input)          |
| `packages/database`   | Typed Supabase client authenticated with Clerk session tokens; RLS tests      |
| `packages/config`     | Shared TypeScript and ESLint configuration                                    |
| `supabase/`           | Supabase CLI config, migrations, and (manual, approval-only) rollback scripts |
| `COLLEGEPLANNER/`     | Obsidian product documentation vault                                          |
| `graphify-out/`       | Graphify code knowledge graph (`graphify update .` after code changes)        |

## Requirements

- Node.js `^22.13.0 || ^24.3.0` (verified locally on 24.19.0)
- pnpm 10.33 (`packageManager` is pinned in `package.json`)
- For mobile testing: Expo Go (SDK 57) on a device signed in to an Expo account

## Commands

Run from the repository root.

| Command                 | What it does                                                               |
| ----------------------- | -------------------------------------------------------------------------- |
| `pnpm install`          | Install all workspaces                                                     |
| `pnpm dev:web`          | Start the web app at http://localhost:3000 (builds packages first)         |
| `pnpm dev:mobile`       | Start the Expo dev server (scan the QR code with the iPhone camera)        |
| `pnpm lint`             | ESLint in every workspace                                                  |
| `pnpm typecheck`        | TypeScript in every workspace                                              |
| `pnpm test`             | Unit tests (Vitest)                                                        |
| `pnpm test:integration` | Supabase RLS integration tests (needs `packages/database/.env.test.local`) |
| `pnpm build`            | Build packages and the web app                                             |
| `pnpm format:check`     | Prettier check (`pnpm format` to fix)                                      |
| `pnpm check`            | Format check, lint, typecheck, test, and build                             |

Additional checks:

- `pnpm --filter @campvia/web test:routes`: route checks against a running web server
  (`EXPECT_AUTH=configured` or `missing`).
- `pnpm --filter @campvia/database check:web-auth`: end-to-end web server-side auth and Supabase
  authorization check against a running web server (uses the two Clerk Development test users).
- `pnpm --filter @campvia/mobile doctor`: Expo Doctor.
- `pnpm --filter @campvia/mobile export:check`: bundle the iOS and Android JavaScript.
- After changing `apps/mobile/.env.local`, start Expo with `--clear`
  (`pnpm --filter @campvia/mobile start --clear`); Metro otherwise serves cached bundles without
  the new `EXPO_PUBLIC_*` values.

## Environment variables

Copy each template to its `.env.local` (gitignored) and fill in **Development** values only.

| Template                              | Local file                          | Contains                     |
| ------------------------------------- | ----------------------------------- | ---------------------------- |
| `apps/web/.env.example`               | `apps/web/.env.local`               | Clerk keys, Supabase public  |
| `apps/mobile/.env.example`            | `apps/mobile/.env.local`            | Publishable keys only        |
| `packages/database/.env.test.example` | `packages/database/.env.test.local` | Integration-test credentials |

Rules:

- `NEXT_PUBLIC_*` and `EXPO_PUBLIC_*` values are embedded in client bundles. Only publishable keys
  may use those prefixes. The validation schemas reject Supabase secret (`sb_secret_`) and legacy
  JWT keys in public variables.
- `CLERK_SECRET_KEY` is server-only (read through `server-only` modules in the web app).
- No Supabase service-role or secret key is used anywhere in the apps.
- Clerk keyless mode is disabled: missing keys fail closed instead of creating a Clerk app.

## Authentication and database access

- Clerk is the identity provider. Supabase verifies Clerk session tokens through its **Clerk
  third-party auth integration** (not the deprecated JWT template).
- Ownership columns store Clerk user IDs as `text`, defaulting to `auth.jwt() ->> 'sub'`.
  Application code never sends a user ID; Row Level Security enforces ownership.
- Web: every protected page, layout, and Server Action verifies the session itself; `proxy.ts`
  only establishes the Clerk context.
- Mobile: Clerk sessions are stored with `expo-secure-store`; sign-in uses Clerk's hosted Account
  Portal in a system browser session, which works in Expo Go.

## Database migrations

Migrations in `supabase/migrations/` are applied to the hosted `campvia-dev` project only with
product-owner approval:

The `login` step needs an interactive terminal (run it in a separate terminal, not through an
agent's non-interactive shell).

```sh
pnpm exec supabase login          # interactive, once per machine
pnpm db:link --project-ref <ref>  # campvia-dev project ref
pnpm db:push:dry-run              # review what would be applied
pnpm db:push                      # apply (approval required)
pnpm db:types                     # regenerate packages/database/src/database.types.ts
```

Rollback scripts in `supabase/rollbacks/` are destructive and are never applied automatically.
