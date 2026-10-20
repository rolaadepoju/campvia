# CAMPVIA | PROJECT STATE

**Product:** Campvia  
**Tagline:** Your college life, figured out.  
**Current Stage:** Development  
**Current Phase:** Phase 0: Project Foundation (authorized October 20, 2026)  
**Implementation Status:** Phase 0 IMPLEMENTED — VERIFICATION PENDING (all local, live-service, browser, and iPhone verifications passed; only the first GitHub Actions run remains, which requires an authorized push)  
**Initial University:** Texas Tech University  
**Last Updated:** October 20, 2026  
**Next Milestone:** Authorized Phase 0 commit and push, then a passing first GitHub Actions run

---

## 1. Project Overview

Campvia is an AI-powered college life management platform that combines:

- University course searching and class scheduling
- Assignment and task management
- Canvas calendar synchronization
- AI study and productivity planning
- Unified academic and personal calendars
- Work shifts and project management
- Campus events and local news
- GPA and academic planning tools
- Premium intelligent automation

Campvia will support web, iOS, and Android through a shared backend.

### Product Identity

**Public Product Name:** Campvia

**Tagline:** Your college life, figured out.

**Local Development Folder:** `college planner`

**Obsidian Vault:** `COLLEGEPLANNER/`

**Private GitHub Repository:** `campvia`

Do not confuse the local development folder name with the public product name.

---

## 2. Approved Technology Stack

| Component | Technology |
|---|---|
| Website | Next.js + TypeScript |
| Web Hosting | Vercel |
| Mobile Applications | React Native + Expo |
| Mobile Builds | Expo EAS |
| Monorepo | Turborepo |
| Package Manager | pnpm |
| Database | Supabase PostgreSQL |
| Authentication | Clerk |
| Social Login | Google + Apple |
| Web Payments | Stripe |
| Mobile Payments | Platform-compliant billing |
| Web Styling | Tailwind CSS + shadcn/ui |
| Mobile Styling | NativeWind |
| Student AI | Provider-agnostic AI API |
| AI Developer | Claude Code |
| Code Intelligence | Graphify |
| Documentation | Obsidian |
| Version Control | Git + GitHub |

Package compatibility, exact versions, AI provider selection, and production infrastructure costs must be validated during development.

---

## 3. Development Environment

### Reported Completed Setup

- [x] VS Code installed and configured
- [x] Local `college planner` workspace opened
- [x] Node.js installed
- [x] Git installed
- [x] Prettier extension installed
- [x] ESLint extension installed
- [x] Claude Code extension installed
- [x] Expo Tools extension installed
- [x] GitHub account connected to VS Code
- [x] Local Git repository initialized
- [x] Private GitHub `campvia` repository created
- [x] Initial Git commits pushed
- [x] `.gitignore` created
- [x] Obsidian installed and configured
- [x] `COLLEGEPLANNER` vault created
- [x] Core Obsidian folder structure created
- [x] Graphify v0.9.87 installed
- [x] Graphify project integration configured
- [x] Graphify Claude hooks configured
- [x] Root `CLAUDE.md` created
- [x] Root `CLAUDE.md` updated with final product instructions
- [x] `PROJECT_STATE.md` created
- [x] Core project documentation prepared

These items reflect previously reported setup and completed user actions. Items verified locally are recorded in the audit below.

### Read-only Environment Audit (October 19, 2026)

Performed by Claude Code. No files were modified, no packages were installed, and nothing was committed, pushed, fetched, or deployed during the audit.

**PASS**

| Check | Verified Result |
|---|---|
| Root `CLAUDE.md` | Readable |
| `.claude/CLAUDE.md` | Readable; compatible with root `CLAUDE.md` |
| `PROJECT_STATE.md` | Readable |
| Obsidian vault | All 17 documents listed in `CLAUDE.md` exist on disk, are readable by Claude Code, and are tracked by Git |
| Graphify skill | `.claude/skills/graphify/SKILL.md` and 8 reference files present; skill version 0.9.87 |
| Graphify Claude hooks | `.claude/settings.json` defines PreToolUse hooks for `Bash\|Grep` and `Read\|Glob`; `graphify hook-guard search` and `graphify hook-guard read` both exit 0 |
| Graphify CLI | `graphify 0.9.87` responds; matches skill version |
| Node.js | v24.19.0 |
| pnpm | 10.33.0 (corepack 0.35.0 also available) |
| npm | 11.17.0 |
| Git | 2.55.0 |
| Branch | `main` |
| Remote | `origin` → `https://github.com/rolaadepoju/campvia.git` |
| Working tree at audit time | Clean; local `main` matched last-known `origin/main` (remote not re-fetched) |
| `.gitignore` | Excludes `.env*`, key files, build output, `.expo`, `.turbo`, `.obsidian`, and `.claude/settings.local.json` |
| Secret scan | No secret-like patterns found in tracked files |

**NOT VERIFIED / NOT PRESENT**

| Item | Status | Notes |
|---|---|---|
| Docker | Not installed | Required for a local Supabase stack (`supabase start`); alternative is a hosted development Supabase project |
| Supabase CLI | Not installed globally | Can run through `pnpm dlx`/`npx` or as a dev dependency |
| GitHub CLI (`gh`) | Not installed | Recommended for CI and pull request review; not strictly required for Phase 0 |
| EAS / Expo CLI | Not installed globally | Normally run through `npx`; not a blocker |
| Java / Android SDK | Not installed | Needed only for a local Android emulator; Expo Go on a physical device is an alternative |
| iOS tooling | Not available | Xcode is unavailable on Windows; iOS builds require EAS cloud builds or Expo Go on a physical iPhone |
| Python | Not on PATH | Graphify works without it; no current dependency identified |
| `graphify-out/` knowledge graph | Not generated | Expected; no application code exists yet |
| Graphify Git hooks | Not installed | No non-sample hooks in `.git/hooks`; Claude Code hooks are present. Optional |
| Supabase, Clerk, Expo, and Vercel accounts/projects | Not verified | External services cannot be verified locally |
| Node.js 24 compatibility with Next.js and Expo | Not verified | Verify during Phase 0 planning |

### Remaining Environment Checks

- [x] Verify current Node.js version
- [x] Verify pnpm availability
- [x] Verify Git repository status
- [x] Verify GitHub remote configuration
- [x] Confirm local branch is correct
- [x] Confirm all Obsidian documents exist
- [x] Confirm Claude Code can read the Obsidian vault
- [x] Verify Graphify project integration
- [x] Confirm root and `.claude/` instructions are compatible
- [x] Review pending Git changes (clean at audit time)
- [x] Check for accidentally included secrets
- [ ] Decide on local Docker-based Supabase versus a hosted development Supabase project
- [ ] Confirm development accounts for Supabase, Clerk, and Expo
- [ ] Decide on Android and iOS device testing approach
- [ ] Optionally install GitHub CLI
- [ ] Commit updated documentation with authorization
- [ ] Push approved documentation commit to private GitHub
- [ ] Receive explicit authorization for Phase 0

---

## 4. Obsidian Documentation

The official planning vault is located at:

`COLLEGEPLANNER/`

### Vault Home

- `Campvia HQ.md`

### 01 - Product

- `Product Vision.md`
- `Feature Specification.md`

### 02 - Design

- `Brand Identity.md`
- `Design System.md`
- `User Experience & Screen Flows.md`

### 03 - Engineering

- `Technical Architecture.md`

### 04 - Development

- `Development Roadmap.md`
- `Claude Operating Rules.md`

### 05 - Research

- `University Data Sources.md`
- `Competitor Analysis.md`
- `Canvas Integration Research.md`
- `Market, Pricing & AI Cost Research.md`

### 06 - Launch

- `Beta Testing Plan.md`
- `Marketing Strategy.md`
- `Security, Privacy & Legal Checklist.md`
- `Final Launch Checklist.md`

### Documentation Status

The user has reported saving the notes above.

The following documents have been revised to reflect the updated Free vs. Pro decision:

- [x] Campvia HQ
- [x] Product Vision
- [x] Master Feature Specification
- [x] Technical Architecture
- [x] Development Roadmap
- [x] Root `CLAUDE.md`
- [x] Root `PROJECT_STATE.md` (current update)

### Documentation Corrections (October 19, 2026)

Documentation-only maintenance authorized by the product owner. Changes are uncommitted pending review.

- `05 - Research/Competitor Analysis.md`: The "Important Strategic Change" section now records that the product owner APPROVED one free Canvas iCalendar feed with basic importing and periodic automatic syncing. Historical research context is preserved.
- `01 - Product/Product Vision.md`: Removed ambiguous "separate supported integrations" wording and stated the permanent iCalendar-link-only Canvas policy.
- `02 - Design/User Experience & Screen Flows.md`: Removed the Pro trial option from the Canvas onboarding screen and the "start an eligible trial" connection step; replaced "synchronization occurs according to subscription access" with free periodic syncing; added that losing Pro does not stop basic Canvas syncing.
- `06 - Launch/Final Launch Checklist.md`: Replaced "Free syncing works according to finalized entitlements" with an explicit free Canvas syncing acceptance check.
- `05 - Research/Canvas Integration Research.md`: Clarified the open premium-value research question so it does not imply basic syncing could become premium.

### Remaining Documentation Verification

- [x] Verify all documents are present on disk
- [x] Search older notes for conflicting Canvas paywall requirements (keyword scan; corrections listed above)
- [x] Review Claude Operating Rules for consistency (keyword scan; no conflicts found)
- [x] Review User Experience & Screen Flows for consistency (Canvas and Pro sections corrected)
- [x] Review research and launch notes for outdated assumptions (Canvas and monetization keyword scan)
- [ ] Confirm Obsidian internal links resolve
- [x] Confirm Claude can access and read the actual documents
- [ ] Full line-by-line review of every note (only keyword-targeted review performed)
- [ ] Commit documentation after review

Documentation is not proof of implementation.

---

## 5. Final Canvas Integration Policy

**Status: APPROVED**

Campvia will integrate with Canvas exclusively through student-provided iCalendar feed URLs.

### Approved Features

- Student pastes a personal Canvas calendar link
- Secure server-side calendar retrieval
- Supported dated assignment importing
- Calendar event importing
- Deadline updates
- Duplicate prevention
- Local completion tracking
- Periodic automatic synchronization
- Sync status
- Feed disconnection

### Prohibited Integration Methods

- Canvas REST API
- Canvas GraphQL API
- Canvas OAuth
- Canvas account login
- Canvas password collection
- Institutional Canvas developer keys
- Canvas API tokens
- Browser-based Canvas login automation

Do not propose alternative Canvas account-level integration methods unless the product owner changes this decision.

### Known Canvas Feed Limitations

Calendar feeds do not reliably provide:

- Grades
- Gradebook records
- Assignment submission status
- Complete assignment instructions
- All undated assignments
- Complete course enrollment information

Campvia-local completion status is not evidence of submission through Canvas.

### Security Requirements

- HTTPS-only feed retrieval
- Strict URL validation
- SSRF prevention
- DNS and redirect protections
- Encrypted credential storage
- Request timeouts
- Response-size limits
- Backend-only retrieval
- Secure authorization
- No feed credentials in logs
- Credential deletion upon disconnection

**Implementation Status: NOT STARTED**

---

## 6. Final Free and Pro Monetization Policy

**Status: APPROVED**

### Campvia Free

**Price:** $0

Approved features:

- University onboarding
- University course search where supported
- Class schedule builder
- Unlimited manual assignments and tasks
- Basic academic calendar
- Personal and work organization
- One Canvas iCalendar feed connection
- Basic Canvas assignment importing
- Periodic automatic Canvas synchronization
- Basic assignment reminders
- Campus event discovery
- GPA calculations
- Limited AI planning

### Campvia Pro

Includes everything in Free, plus:

- Advanced AI study scheduling
- Intelligent workload optimization
- Adaptive scheduling recommendations
- Enhanced deadline intelligence
- Multiple supported calendar connections
- Advanced productivity analytics
- Premium planning automation
- Higher AI usage allowances

### Proposed Pricing

| Plan | Proposed Price |
|---|---:|
| Free | $0 |
| Pro Monthly | $4.99 |
| Pro Annual | $34.99 |

Potential seven-day trial.

Final pricing, trial policy, billing implementation, and AI allowances require validation.

### Permanent Monetization Requirements

1. Basic Canvas importing is free.
2. Periodic basic Canvas synchronization is free.
3. One Canvas feed is included for free.
4. Unlimited manual assignments are free.
5. Basic class scheduling is free.
6. Advanced AI and automation are premium.
7. Premium access is enforced server-side.
8. Existing assignments remain available after Pro expiration.
9. Free basic Canvas syncing continues after Pro expiration.
10. Never advertise unfinished premium functionality.

**Billing Implementation Status: NOT STARTED**

---

## 7. Current Repository Implementation

**NO CAMPVIA PRODUCT FEATURES HAVE BEEN IMPLEMENTED.** Phase 0 added the development foundation only (see Section 9). All Phase 0 changes are local and uncommitted.

The repository contains:

- Git configuration, `.gitignore`, Obsidian vault, `CLAUDE.md`, `PROJECT_STATE.md`, VS Code workspace file (pre-existing)
- Project-scoped Graphify configuration in `.claude/` (pre-existing, unchanged)
- pnpm + Turborepo monorepo (Phase 0)
- `apps/web`: Next.js foundation with Clerk and development diagnostics (Phase 0)
- `apps/mobile`: Expo foundation with Clerk and development diagnostics (Phase 0)
- `packages/shared`, `packages/validation`, `packages/database`, `packages/config` (Phase 0)
- `supabase/`: CLI config, one development-only migration (NOT applied remotely), rollback script (Phase 0)
- `.github/workflows/ci.yml`: CI workflow (local only, never run on GitHub) (Phase 0)
- `graphify-out/`: code knowledge graph generated with `graphify update .` (Phase 0)

### Not Yet Implemented

- Production-ready authentication flows (Phase 0 provides development foundations only)
- Product database schema (only a development-only smoke-test table exists, unapplied)
- Course search
- Course schedule builder
- Assignment management
- Unified calendar
- Canvas feed importing
- Background synchronization
- Campvia AI
- Campus discovery
- Stripe subscriptions
- Mobile subscriptions
- Production deployment

Do not mistake planned folder structures for implemented features.

---

## 8. Development Phase Progress

| Phase | Description | Status |
|---|---|---|
| Preparation | Documentation and environment | Complete |
| 0 | Project Foundation | IN PROGRESS (authorized October 20, 2026) |
| 1 | Design System and Navigation | Not Started |
| 2 | Core Academic Planner | Not Started |
| 3 | University Course Data | Not Started |
| 4 | Canvas Calendar Integration | Not Started |
| 5 | Campvia AI | Not Started |
| 6 | Campus Discovery | Not Started |
| 7 | Campvia Pro and Billing | Not Started |
| 8 | Security and Quality Assurance | Not Started |
| 9 | Texas Tech Beta | Not Started |
| 10 | Public Launch | Not Started |
| 11 | University Expansion | Not Started |

Security and testing responsibilities apply continuously throughout development.

Only Phase 0 is authorized. Phase 1 and later phases require separate authorization.

---

## 9. Phase 0: Project Foundation

**Authorization Status: AUTHORIZED (October 20, 2026), Phase 0 only.** Commits, pushes, deployments, EAS builds, remote migrations, paid services, and Phase 1 remain unauthorized.

**Status: IMPLEMENTED — VERIFICATION PENDING.** The foundation is implemented. Live Clerk ↔ Supabase authentication, RLS, web server-side authorization, the real browser sign-in flow, and the real iPhone Expo Go flow are verified. The only remaining acceptance criterion is a passing GitHub Actions run, which requires an authorized commit and push.

### Technical Decisions (verified against npm and official docs, October 20, 2026)

| Area | Decision | Reason |
|---|---|---|
| Mobile SDK | Expo SDK 57 (React Native 0.86.3, React 19.2.3) | SDK 58 was released October 15, 2026, but App Store Expo Go supports SDK 57 only until the SDK 58 store build ships. NativeWind 4.2.7 explicitly supports SDK 57. |
| Web | Next.js 16.4.2, React 19.3.0, Cache Components + Partial Prefetching (template defaults) | Current stable; `create-next-app` default React version |
| React versions | Web 19.3.0, mobile 19.2.3 | React Native 0.86 pins React 19.2.3; no shared package depends on React |
| TypeScript | 6.0.3 | TypeScript 7 is `latest` but typescript-eslint supports `<6.1` |
| ESLint | 9.39.5 | eslint-plugin-react / eslint-plugin-import do not support ESLint 10 (ESLint 9 shows a deprecation notice) |
| Web styling | Tailwind CSS 4.3, shadcn/ui 4.22 (`base-nova`, Base UI) | Current stable |
| Mobile styling | NativeWind 4.2.7 + Tailwind CSS 3.4.19 | NativeWind v5 is still a release candidate |
| Clerk | `@clerk/nextjs` 7.9.17; `@clerk/expo` 4.13.0 | `@clerk/clerk-expo` is deprecated |
| Clerk ↔ Supabase | Supabase third-party auth (Clerk session tokens via `accessToken`) | JWT-template integration deprecated April 1, 2025; Supabase JWT secret never shared |
| Identity model | Clerk user IDs stored as `text`, default `auth.jwt() ->> 'sub'` | Clerk IDs are not Supabase Auth UUIDs |
| Web authorization | Resource-based checks in each page, layout, and Server Action; `proxy.ts` only sets up Clerk | Clerk deprecated `createRouteMatcher`; Next.js recommends per-resource checks |
| Mobile sign-in | Clerk hosted Account Portal (`useHostedAuth`) | Works in Expo Go for email, Google, and Apple; native Google/Apple sign-in requires a development build |
| Mobile session storage | `@clerk/expo/token-cache` (expo-secure-store: iOS Keychain / Android Keystore) | Secure token storage |
| Clerk keyless mode | Disabled (`NEXT_PUBLIC_CLERK_KEYLESS_DISABLED=1`) | Prevents automatic creation of an unapproved Clerk application |
| Shared packages | Compiled ESM (`tsc` → `dist/`) | Works with Next.js and Metro without bundler-specific transpilation |
| Supabase CLI | `supabase` 2.121.0 as a root dev dependency; no Docker | Hosted `campvia-dev` is used; the local Supabase stack is not required |
| Tests | Vitest 5 | Unit tests for packages and platform-neutral mobile modules |

### Packages Added

Root: `turbo` 2.11.9, `prettier` 3.9.10, `typescript` 6.0.3, `supabase` 2.121.0.
Web: `next`, `react`/`react-dom` 19.3.0, `@clerk/nextjs`, `@base-ui/react`, `class-variance-authority`, `cn` (shadcn's class merger, published by the shadcn maintainer), `lucide-react`, `tw-animate-css`, `server-only`, Tailwind CSS v4, `shadcn`, `eslint-config-next`.
Mobile: Expo SDK 57 modules, `@clerk/expo`, `expo-secure-store`, `expo-auth-session`, `expo-crypto`, `expo-web-browser`, `nativewind`, `react-native-css-interop` (direct dependency required under pnpm isolation), Tailwind CSS v3, `eslint-config-expo`.
Packages: `zod` 4.6.7, `@supabase/supabase-js` 2.118.0, `@clerk/backend` 3.25.0 (integration tests only), `vitest`, `vite`, `typescript-eslint`, `@eslint/js`, `eslint-config-prettier`, `globals`.

All versions are pinned exactly, except Expo SDK modules, which use Expo's SDK ranges (`expo install --check` reports up to date).

### Files Added or Modified

- Root: `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `turbo.json`, `.prettierrc.json`, `.prettierignore`, `README.md`, `.gitignore` (modified: build, Expo, and Supabase ignores; `.env.*.example` allowed)
- `apps/web/`: Next.js app (`src/app`, `src/components`, `src/lib`, `src/proxy.ts`, `scripts/check-routes.mjs`, `.env.example`)
- `apps/mobile/`: Expo app (`src/app`, `src/components`, `src/lib`, NativeWind config, `.env.example`). The template's nested `.claude/settings.json` (which enabled an Expo Claude plugin), `.vscode/`, MIT `LICENSE`, and example screens/assets were removed.
- `packages/{config,shared,validation,database}/`
- `supabase/config.toml`, `supabase/migrations/20261020000100_phase0_dev_smoke_tests.sql`, `supabase/rollbacks/20261020000100_phase0_dev_smoke_tests.down.sql`
- `.github/workflows/ci.yml`
- `graphify-out/` (generated)
- Unchanged: `CLAUDE.md`, `.claude/` (Graphify skill, settings, hooks), Obsidian notes other than those listed in Section 4

### Database Migration (APPLIED to `campvia-dev`, October 20, 2026)

`20261020000100_phase0_dev_smoke_tests.sql` creates one DEVELOPMENT-ONLY table, `public.dev_smoke_tests`, used solely to verify Clerk identity, RLS ownership, and persistence. It is additive only.

- `user_id text` defaults to the verified Clerk `sub` claim
- RLS enabled explicitly; policies for `authenticated` only: select/insert/delete where `user_id = (select auth.jwt() ->> 'sub')`
- No privileges for `anon`; no UPDATE privilege
- Must be dropped before beta (rollback script provided; destructive, approval required)

**Applied with product-owner approval** using the Supabase CLI (`supabase link` + `db push`; no database password was needed because the CLI used a temporary login role via the signed-in session). The dry run listed only `20261020000100_phase0_dev_smoke_tests.sql` (no seeds, no roles). Verified afterwards:

- `supabase migration list`: local `20261020000100` = remote `20261020000100`
- Hosted catalog (read-only queries via `supabase db query --linked`): RLS enabled; exactly three `{authenticated}` policies (SELECT, INSERT, DELETE) on `user_id = (select auth.jwt() ->> 'sub')`; `authenticated` grants = DELETE, INSERT, SELECT; `anon` grants = none; `user_id` is `text` defaulting to `auth.jwt() ->> 'sub'`; `dev_smoke_tests` is the only table in `public`
- `packages/database/src/database.types.ts` regenerated from the live schema (`pnpm db:types`)
- Test data cleaned up: 0 rows remain; 0 active Clerk sessions on either test user

Local CLI link state is in `supabase/.temp/` (gitignored).

### Verification Results (October 20, 2026)

| Check | Command | Result |
|---|---|---|
| Workspace install | `pnpm install` | PASS (7 workspaces, lockfile generated) |
| Turborepo recognizes all workspaces | `turbo run …` | PASS (6 packages in scope) |
| Shared packages compile | `turbo run build` | PASS |
| Lint, typecheck, unit tests, build (uncached) | `pnpm turbo run lint typecheck test build --force` | PASS (19/19 tasks) |
| Unit tests | `pnpm test` | PASS: 47 tests (shared 5, validation 16, database 23, mobile 3) |
| Local migration + RLS test (PGlite, worst-case default grants) | `vitest` (`migrations.test.ts`) | PASS: 16 tests |
| Frozen-lockfile install | `pnpm install --frozen-lockfile` | PASS |
| Formatting | `pnpm format:check` | PASS |
| Web production build | `next build` (no keys) | PASS |
| Web dev server starts | `next dev` | PASS (ready in ~3 s) |
| Web route checks, production server, auth not configured | `test:routes` with `EXPECT_AUTH=missing` | PASS 5/5 (home, security headers, health, 404, `/dev` returns 404 without Clerk) |
| Tailwind CSS + shadcn/ui render | Production build + rendered home page | PASS (build compiles; components render) |
| Expo configuration | `expo-doctor` 1.21.5 | PASS 21/21 |
| Expo SDK alignment | `expo install --check` | PASS |
| Mobile typecheck / lint / unit tests | `tsc`, `eslint`, `vitest` | PASS |
| Mobile iOS + Android bundles | `expo export --platform ios --platform android` | PASS (Hermes bundles; NativeWind classes, brand tokens, and shared packages resolved) |
| Expo dev server starts | `expo start` + manifest + iOS dev bundle | PASS (manifest: Campvia / campvia / owner campvia / SDK 57; 13 MB iOS dev bundle served) |
| No credentials in mobile bundle (real env, cleared Metro cache) | Byte scan of iOS and Android bundles with positive controls | PASS (Clerk publishable key, Supabase URL, and Supabase publishable key present; Clerk secret absent; no `sb_secret_` value) |
| Environment files | Schema validation (values never printed) | PASS (web public/server and mobile public valid; same Supabase project and Clerk Development instance; `.env.local` files and `.env.test.local` gitignored) |
| Live preflight | Clerk Backend API + Supabase REST | PASS (test users exist; server-side sessions work; tokens carry `role: authenticated`; Supabase accepts Clerk tokens and rejects a forged token with 401) |
| Remote migration | `supabase db push` (after matching dry run) | PASS (see Database Migration above) |
| RLS integration tests (hosted, real Clerk tokens) | `pnpm test:integration` | PASS 9/9: owner create; owner read; cross-user read hidden; cross-user delete prevented; impersonating insert rejected (42501); update rejected (42501); anonymous read/write rejected (42501); forged token rejected; owner delete |
| Web route checks with Clerk configured (dev and production servers) | `test:routes` with `EXPECT_AUTH=configured` | PASS 6/6 (signed-out `/dev` redirects to `/sign-in?redirect_url=…/dev`; no protected content in the response) |
| Web production build with real keys | `next build` | PASS (no blocking-prerender errors) |
| Web server-side auth + Supabase authorization (production server) | `pnpm --filter @campvia/database check:web-auth` | PASS 15/15: Student A sees own identity, role claim, and own note via the server-side Supabase client; Student B sees own identity but not A's note or ID; signed-out and forged-token requests get no signed-in view or data |
| Web CI scenario (no credentials) | No-key `next build` + `test:routes` `EXPECT_AUTH=missing` | PASS 5/5 |
| Web server logs | Dev and production logs | PASS (no errors after fixes; no key or token strings) |
| Interactive browser sign-in (Clerk UI) and authentication checks | Manual in a browser (product owner) | PASS (user-verified October 20, 2026) |
| Web Server Action form: live Supabase record create and delete | Manual in a browser (product owner) | PASS (user-verified October 20, 2026) |
| Web sign-out | Manual in a browser (product owner) | PASS (user-verified October 20, 2026) |
| iPhone Expo Go: launch, Clerk sign-in, live Supabase create/read/delete, sign-out | Manual on device (product owner) | PASS (user-verified October 20, 2026) |
| Native Apple / Google sign-in on iOS | Requires a development build (EAS or Mac) | NOT VERIFIED (out of Phase 0 scope without EAS approval) |
| GitHub Actions CI | Requires push | NOT VERIFIED (workflow prepared locally only; CI scenario simulated locally) |

### Fixes Made During Verification (October 20, 2026)

- `apps/web/src/components/site-header.tsx`: Clerk's server-side `<Show>` reads the request; wrapped in `<Suspense>` (Cache Components blocking-prerender error that only appeared once Clerk keys were configured).
- `apps/web/src/app/dev/layout.tsx`, `page.tsx`: `export const instant = false` (dev-only, auth-gated route; signed-out redirects cannot be instant-validated).
- `packages/database/src/rls.integration.test.ts`: cleanup now deletes every row tagged with the run marker for both users (covers rows a broken policy might let through) and revokes sessions even when tests fail.
- Added `packages/database/src/migrations.test.ts` (PGlite) and `packages/database/scripts/check-web-auth.mjs`; added dev dependency `@electric-sql/pglite` 0.5.8.
- `packages/database/src/database.types.ts`: replaced the hand-written types with types generated from the live schema.

### Notes

- `@expo/ngrok` (added during troubleshooting for `expo start --tunnel`) was removed with product-owner approval; the iPhone test succeeded in Expo LAN mode, so tunnel mode is not needed.
- Start Expo with `--clear` after changing `apps/mobile/.env.local`; Metro otherwise serves cached bundles without the new `EXPO_PUBLIC_*` values.

### Phase 0 Remaining Verification (requires the product owner)

1. [x] iPhone Expo Go test (user-verified October 20, 2026).
2. [x] Interactive web browser test (user-verified October 20, 2026).
3. [ ] Authorized commit and push, then a passing GitHub Actions run.

Which sign-in methods (email, Google, Apple) were exercised in the browser and in Expo Go was not itemized; native (non-browser) Apple/Google sign-in on iOS remains out of scope until a development build is approved.

Completed blockers: Clerk Supabase integration, Supabase Clerk provider, Clerk Native API, local `.env.local` files, two Clerk test users, and the approved migration.

### Planned Scope

#### Monorepo

- Initialize Turborepo
- Configure pnpm workspaces
- Configure TypeScript
- Create shared packages
- Set up linting and formatting

#### Website

- Initialize Next.js
- Configure Tailwind CSS
- Configure shadcn/ui
- Establish application routes
- Verify local development

#### Mobile

- Initialize Expo
- Configure React Native navigation
- Configure NativeWind
- Establish mobile build configuration
- Verify development startup

#### Backend

- Set up Supabase
- Create foundational migrations
- Configure RLS
- Plan secure database access
- Configure Clerk integration foundation

#### Developer Tools

- Preserve Graphify configuration
- Configure automated testing
- Configure GitHub CI
- Establish environment variable conventions
- Update documentation

### Acceptance Criteria

- [x] Website starts (dev and production servers, October 20, 2026)
- [x] Mobile app starts in a supported environment (Expo Go on iPhone, user-verified October 20, 2026)
- [x] Shared packages compile
- [x] TypeScript checks pass
- [x] Linting passes
- [x] Database migrations work (applied to `campvia-dev` with approval; verified via migration list and catalog queries; PGlite migration test passes)
- [x] Foundational authentication is tested where implemented (server-side Clerk sessions, Supabase third-party auth, RLS 9/9, web server-side authorization 15/15; browser and iPhone sign-in, data access, and sign-out user-verified; native iOS Apple/Google sign-in requires a development build and is out of Phase 0 scope)
- [x] No secrets committed (nothing committed; no secrets in the working tree; `.env.local` files ignored)
- [ ] CI runs (workflow prepared locally; GitHub run requires an authorized push)
- [x] Graphify remains operational (`graphify update .` built the graph; hooks active)
- [x] `PROJECT_STATE.md` reflects actual results

Do not mark Phase 0 complete until its requirements have been verified.

---

## 10. Graphify Integration

**Reported Installed Version:** 0.9.87

### Existing Project Integration

- `.claude/skills/graphify/`
- `.claude/settings.json`
- `.claude/CLAUDE.md`
- Root `CLAUDE.md`

### Existing Instructions

When a knowledge graph exists:

- Use `graphify query` for relevant codebase questions.
- Use `graphify path` to investigate relationships.
- Use `graphify explain` for focused concepts.
- Use generated wiki documentation for navigation where available.

After authorized code changes:

`graphify update .`

### Important Notes

- Preserve the existing hooks.
- Preserve project-scoped configuration.
- Do not remove Graphify files without approval.
- A generated graph does not prove that application functionality exists.
- The Graphify hooks and commands must still be verified locally.

### Pending

- [x] Confirm Graphify CLI responds (0.9.87, October 19, 2026)
- [x] Confirm project hooks remain valid (both hook guards exit 0)
- [x] Confirm Claude can access the Graphify skill
- [x] Verify Graphify behavior after actual code exists (October 20, 2026: `graphify update .` AST-only build: 115 code files, 1774 nodes, 2085 edges, 177 communities; `graphify query` returns relevant files; PreToolUse hooks now direct searches to the graph)
- [ ] Decide whether to install optional Graphify Git hooks
- [ ] Decide Git tracking for `graphify-out/` (nothing committed or deleted yet). Recommendation: track `graph.json`, `GRAPH_REPORT.md`, `.graphify_labels.json`, `.graphify_labels.json.sig`, `.graphify_root` (no machine-specific paths found); ignore `cache/` (local AST cache, session nudge files, temp backups), dated snapshot folders such as `2026-10-20/`, and `manifest.json` (per-machine mtimes); `graph.html` is optional (1.4 MB, regenerated from `graph.json`)
- [x] Graph refreshed after verification fixes (October 20, 2026: 1826 nodes, 2145 edges, 182 communities; queries return the expected files)
- [ ] Optional: install `graphifyy[sql]` so `.sql` migrations are included in the graph (currently skipped)
- [ ] Semantic (LLM) extraction of documentation not run (API cost; requires approval)

---

## 11. Claude Code Operating Rules

Claude Code is the primary AI development assistant.

### Before Implementation

Claude must:

1. Read root `CLAUDE.md`.
2. Read `PROJECT_STATE.md`.
3. Review relevant Obsidian documentation.
4. Inspect the repository.
5. Review Graphify where appropriate.
6. Confirm the authorized development phase.
7. Identify dependencies and risks.
8. Explain the implementation plan.

### During Implementation

Claude must:

- Work within approved scope.
- Follow the approved stack.
- Preserve existing work.
- Implement real functionality.
- Protect student data.
- Respect the Canvas policy.
- Respect Free and Pro rules.
- Write relevant tests.
- Avoid unapproved deployments or destructive operations.

### After Implementation

Claude must:

- Run relevant verification.
- Update Graphify after code changes.
- Update this file.
- Update relevant Obsidian documents.
- Report changed files.
- Report test results.
- Report unresolved issues.
- Identify the next milestone.

### Authorization Rules

Explicit approval is required before:

- Beginning Phase 0
- Starting another development phase
- Pushing to GitHub
- Production deployment
- Production database operations that are destructive
- Purchasing services
- Enabling billable infrastructure
- Changing major technology choices
- Changing the Canvas integration policy
- Moving basic Canvas syncing behind Pro

---

## 12. Known Issues, Risks and Open Decisions

### Active Pre-development Items

**Documentation Consistency**

A keyword-targeted scan on October 19, 2026 found and corrected outdated Free vs. Pro and Canvas wording in five notes (see Section 4). A full line-by-line review of every note has not been performed.

**Repository Verification**

Verified clean on October 19, 2026 before documentation maintenance. The documentation corrections are uncommitted.

**Phase 0 Prerequisites**

Docker, the Supabase CLI, GitHub CLI, and Android tooling are not installed. Supabase, Clerk, and Expo development accounts are not verified. See Section 3.

**University Data Availability**

Permitted sources for real Texas Tech course sections and campus events require implementation-stage verification.

**Canvas Synchronization**

Actual feed parsing, credential security, and sustainable synchronization cadence have not been tested.

**AI Provider and Costs**

The production AI provider, models, allowances, and cost limits have not been finalized.

**Mobile Billing**

Apple and Google purchasing requirements must be checked against current platform rules.

**Branding**

Final visual identity and certain design details remain subject to approval.

**Production Infrastructure**

Database, authentication, hosting, and background-job production configurations have not been established.

### Critical Blockers

No critical security defects are known. Phase 0 completion awaits only an authorized commit and push followed by a passing GitHub Actions run.

**Phase 0 Technical Risks**

- Expo SDK 58 upgrade is needed once App Store Expo Go moves to SDK 58 (Expo Go supports only the latest SDK).
- ESLint 9 is deprecated upstream; ESLint 10 is blocked by eslint-plugin-react/import support.
- `crypto-js` (deprecated) is a transitive dependency of Clerk's `@clerk/clerk-js`.
- Native Apple and Google sign-in on iOS need a development build, which requires an EAS cloud build (approval) or a Mac.
- Clerk hosted sign-in in Expo Go uses an `exp://` redirect; Clerk may require the redirect to be allowlisted.

Unverified prerequisites must not be described as successfully tested.

---

## 13. Development Quality Rules

A feature is complete only when:

- Real functionality exists.
- Student data persists correctly.
- Authorization is enforced.
- Relevant tests pass.
- Important edge cases are handled.
- Security requirements are met.
- Known limitations are recorded.
- Documentation reflects actual implementation.

### Allowed Status Values

- NOT STARTED
- IN PROGRESS
- IMPLEMENTED — VERIFICATION PENDING
- BLOCKED
- COMPLETE — VERIFIED

Do not fabricate results or mark tests as passed when they were not performed.

---

## 14. Git and GitHub Status

### Reported Configuration

- Repository: `campvia`
- Visibility: Private
- Default working branch: `main`
- Remote: `origin`
- Initial Git history created and pushed

### Pending Verification

- [x] Run `git status` (clean at audit time, October 19, 2026)
- [x] Check current branch (`main`)
- [x] Verify remote URL (`https://github.com/rolaadepoju/campvia.git`)
- [x] Review unstaged changes (none at audit time)
- [x] Review staged changes (none at audit time)
- [x] Confirm `.gitignore` excludes sensitive local files
- [x] Verify no secrets are included (pattern scan of tracked files)
- [x] Documentation corrections committed by the product owner (`75cb9cd docs: reconcile Canvas policy and audit findings`); local `main` matched `origin/main` at the start of Phase 0 (remote not re-fetched)
- [ ] Review Phase 0 changes (all local and uncommitted)
- [ ] Commit Phase 0 with authorization
- [ ] Push with authorization (also triggers the first GitHub Actions run)

Do not claim the latest documents are backed up until their commit and push have succeeded.

---

## 15. Documentation and Development Priorities

### Current Priority

Authorized Phase 0 commit and push, then confirm the first GitHub Actions run passes.

### Remaining Phase 0 Tasks

1. [x] Clerk and Supabase dashboard configuration.
2. [x] Local `.env.local` files (web, mobile) and `packages/database/.env.test.local`.
3. [x] Approved Phase 0 migration applied to `campvia-dev`.
4. [x] `pnpm test:integration` (RLS 9/9) and web server-side auth check (15/15).
5. [x] iPhone Expo Go test (user-verified).
6. [x] Interactive browser sign-in, `/dev` form, and sign-out test (user-verified).
7. [ ] Review, then commit and push with authorization (first CI run).
8. [ ] Mark Phase 0 COMPLETE — VERIFIED only after its acceptance criteria pass.

### First Development Goal

Create a functioning Campvia monorepo with working web and mobile foundations, secure backend architecture, and automated validation.

---

## 16. Latest Development Session

**Session Date:** October 20, 2026

**Session Type:** Phase 0 implementation (authorized)

### Completed Work

- Built the pnpm/Turborepo monorepo, the Next.js and Expo foundations, shared packages, the Supabase migration, CI workflow, and documentation (Section 9).
- Configured the ignored database test environment from existing development values (no values printed).
- Applied the approved Phase 0 migration to `campvia-dev` and verified it.
- Verified live Clerk ↔ Supabase authentication, RLS (9/9), and web server-side authorization (15/15).
- Fixed verification findings (Section 9, "Fixes Made During Verification").
- Updated the Graphify code graph.

### Verified Application Features

None. Phase 0 delivers infrastructure and development diagnostics only.

### Production Deployments

None. No commits, pushes, deployments, or EAS builds. The only remote change is the approved development-only migration on `campvia-dev`.

### Next Task

Authorized commit and push, then the first GitHub Actions run (Section 9, "Phase 0 Remaining Verification").

---

## Previous Planning Session

**Session Date:** October 19, 2026

**Session Type:** Pre-development preparation

### Reported Completed Work

- Completed core Obsidian planning documents.
- Completed launch planning documentation.
- Approved basic Canvas syncing as a Free feature.
- Approved advanced AI and automation as Pro features.
- Replaced Master Feature Specification.
- Updated Campvia HQ.
- Updated Product Vision.
- Updated Technical Architecture.
- Updated Development Roadmap.
- Updated root `CLAUDE.md`.
- Prepared updated `PROJECT_STATE.md`.

- Performed a read-only environment audit with Claude Code (Section 3).
- Performed authorized documentation-only maintenance correcting Canvas and monetization wording (Section 4).

### Verified Application Features

None.

### Tests Executed This Session

No application tests exist. Environment checks only: tool version checks, Git status, a secret pattern scan, Graphify hook-guard checks, and `git diff --check` on the documentation corrections.

### Production Deployments

None.

### Next Task

Review and commit the documentation corrections with authorization, resolve Phase 0 prerequisites, then request explicit Phase 0 authorization.

### Active Implementation Phase

At the time of that session: none. Phase 0 was authorized on October 20, 2026.

---

## 17. Final Project Decisions

| Requirement | Approved Decision |
|---|---|
| Public Name | Campvia |
| Tagline | Your college life, figured out. |
| Initial University | Texas Tech |
| Website | Next.js |
| Mobile | React Native + Expo |
| Database | Supabase |
| Authentication | Clerk |
| Web Payments | Stripe |
| Canvas Integration | iCalendar feed links only |
| Canvas API | Prohibited |
| Canvas OAuth | Prohibited |
| Canvas Login | Prohibited |
| Basic Canvas Connection | FREE |
| Periodic Canvas Syncing | FREE |
| Manual Assignments | FREE |
| Course Scheduling | FREE |
| Basic Campus Discovery | FREE |
| Limited AI Planning | FREE |
| Advanced AI Planning | Campvia Pro |
| Advanced Automation | Campvia Pro |
| Proposed Monthly Pro | $4.99 |
| Proposed Annual Pro | $34.99 |
| Development AI | Claude Code |
| Documentation | Obsidian |
| Code Intelligence | Graphify |
| Current Phase | Phase 0: Project Foundation (IMPLEMENTED — VERIFICATION PENDING) |
| Implementation Permission | Phase 0 only (granted October 20, 2026) |

---

## 18. Important Final Instructions

This file must reflect the actual project state.

Never confuse:

- Planning with implementation.
- Sample data with real university information.
- Local tests with production verification.
- A completed interface with a completed feature.
- A Git commit with a successful remote push.
- Campvia-local assignment completion with Canvas submission.
- Free basic Canvas syncing with Pro automation.
- Developer AI tools with the student-facing Campvia AI assistant.

No development phase may begin until explicitly authorized. Only Phase 0 is currently authorized.

---

# CAMPVIA

**Your college life, figured out.**

**Current Status:** PHASE 0 — PROJECT FOUNDATION

**Implementation:** Phase 0 IMPLEMENTED — VERIFICATION PENDING (no product features implemented)

**Next Milestone:** Authorized commit and push, then a passing first GitHub Actions run to complete Phase 0.