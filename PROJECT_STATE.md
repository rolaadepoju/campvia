# CAMPVIA | PROJECT STATE

**Product:** Campvia  
**Tagline:** Your college life, figured out.  
**Current Stage:** Pre-development  
**Current Phase:** Project Preparation  
**Implementation Status:** NOT STARTED  
**Initial University:** Texas Tech University  
**Last Updated:** October 19, 2026  
**Next Milestone:** Review and commit documentation corrections, resolve Phase 0 prerequisites, then Phase 0 authorization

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

**NO APPLICATION FEATURES HAVE BEEN IMPLEMENTED.**

The existing repository is reported to contain:

- Git configuration
- `.gitignore`
- Project-scoped Graphify configuration
- `.claude/` directory
- Root `CLAUDE.md`
- Root `PROJECT_STATE.md`
- Obsidian documentation vault
- VS Code workspace configuration, where present

These files require inspection before their current contents are treated as verified.

### Not Yet Implemented

- Next.js website
- Expo mobile app
- Turborepo monorepo
- Shared packages
- Supabase database schema
- Clerk authentication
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
| Preparation | Documentation and environment | In progress |
| 0 | Project Foundation | Not Started |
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

No application development phase has received authorization yet.

---

## 9. Phase 0: Project Foundation

**Authorization Status: NOT AUTHORIZED**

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

- [ ] Website starts
- [ ] Mobile app starts in a supported environment
- [ ] Shared packages compile
- [ ] TypeScript checks pass
- [ ] Linting passes
- [ ] Database migrations work
- [ ] Foundational authentication is tested where implemented
- [ ] No secrets committed
- [ ] CI runs
- [ ] Graphify remains operational
- [ ] `PROJECT_STATE.md` reflects actual results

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
- [ ] Verify Graphify behavior after actual code exists
- [ ] Decide whether to install optional Graphify Git hooks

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

No confirmed application-level blockers exist because application implementation has not started.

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
- [ ] Review uncommitted documentation corrections
- [ ] Stage approved documentation
- [ ] Create a documentation commit with authorization
- [ ] Push to private GitHub with authorization
- [ ] Confirm remote repository reflects the approved files

Do not claim the latest documents are backed up until their commit and push have succeeded.

---

## 15. Documentation and Development Priorities

### Current Priority

Finish pre-development validation before authorizing implementation.

### Remaining Preparation Tasks

1. Save updated `PROJECT_STATE.md`.
2. Check Obsidian documentation consistency.
3. Verify current repository status.
4. Verify Claude Code can read the project files.
5. Verify Graphify configuration.
6. Confirm all planned documentation is tracked appropriately.
7. Commit and push approved documents.
8. Review Phase 0 scope and prerequisites.
9. Obtain explicit Phase 0 authorization.
10. Start development.

### First Development Goal

Create a functioning Campvia monorepo with working web and mobile foundations, secure backend architecture, and automated validation.

---

## 16. Last Planning Session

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

None. Awaiting explicit authorization.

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
| Current Phase | Pre-development |
| Implementation Permission | Not yet granted |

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

No application development may begin until explicitly authorized.

---

# CAMPVIA

**Your college life, figured out.**

**Current Status:** PRE-DEVELOPMENT

**Implementation:** NOT STARTED

**Next Milestone:** Documentation and repository verification, followed by explicit Phase 0 authorization.