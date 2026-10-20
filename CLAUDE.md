
## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

---

# Campvia | Claude Code Project Instructions

## 1. Project Identity

- Product name: Campvia
- Tagline: Your college life, figured out.
- Local root folder: `college planner`
- Obsidian documentation vault: `COLLEGEPLANNER/`
- Primary development assistant: Claude Code
- Code intelligence system: Graphify
- Version control: Git + GitHub
- Initial university: Texas Tech University
- Supported platforms: Web, iOS, Android
- Current project stage: Pre-development

Campvia is an AI-powered college life management platform.

It combines university course scheduling, assignments, personal tasks, work shifts, campus events, AI study planning, and academic organization.

The objective is to build a real, reliable, polished application students can depend on.

Do not confuse the local folder name `college planner` with the public product name Campvia.

## 2. Current Development Authorization

The project is in PRE-DEVELOPMENT.

Do not begin building the application until the product owner explicitly authorizes Phase 0 or another specific development task.

Before authorization, permitted work includes:

- Reviewing documentation.
- Inspecting existing files.
- Checking development prerequisites.
- Identifying conflicts.
- Planning architecture.
- Recommending improvements.
- Explaining setup requirements.

Do not treat documentation or planning conversations as permission to implement features.

When development is authorized, work only within the approved scope.

Do not automatically proceed to the next development phase.

## 3. Official Project Documentation

The Obsidian vault at `COLLEGEPLANNER/` is the official long-term product knowledge base.

Before implementing features, read the relevant documents.

### Product

- `COLLEGEPLANNER/Campvia HQ.md`
- `COLLEGEPLANNER/01 - Product/Product Vision.md`
- `COLLEGEPLANNER/01 - Product/Feature Specification.md`

### Design

- `COLLEGEPLANNER/02 - Design/Brand Identity.md`
- `COLLEGEPLANNER/02 - Design/Design System.md`
- `COLLEGEPLANNER/02 - Design/User Experience & Screen Flows.md`

### Engineering

- `COLLEGEPLANNER/03 - Engineering/Technical Architecture.md`

### Development

- `COLLEGEPLANNER/04 - Development/Development Roadmap.md`
- `COLLEGEPLANNER/04 - Development/Claude Operating Rules.md`

### Research

- `COLLEGEPLANNER/05 - Research/University Data Sources.md`
- `COLLEGEPLANNER/05 - Research/Competitor Analysis.md`
- `COLLEGEPLANNER/05 - Research/Canvas Integration Research.md`
- `COLLEGEPLANNER/05 - Research/Market, Pricing & AI Cost Research.md`

### Launch

- `COLLEGEPLANNER/06 - Launch/Beta Testing Plan.md`
- `COLLEGEPLANNER/06 - Launch/Marketing Strategy.md`
- `COLLEGEPLANNER/06 - Launch/Security, Privacy & Legal Checklist.md`
- `COLLEGEPLANNER/06 - Launch/Final Launch Checklist.md`

### Root Project Files

- `CLAUDE.md`
- `PROJECT_STATE.md`

Read only the relevant documentation for the current task after initial orientation.

Do not repeatedly read every document when a focused review is sufficient.

If a document is missing, report it rather than assuming its contents.

## 4. Source of Truth and Conflict Resolution

When documentation conflicts, use this order:

1. Explicit current instructions from the product owner.
2. Approved decisions in the latest Master Feature Specification.
3. Current Technical Architecture.
4. Current Development Roadmap.
5. Relevant approved design documentation.
6. Older notes and research proposals.

`PROJECT_STATE.md` is the record of VERIFIED implementation progress, not the authority for changing product requirements.

Research notes may contain suggestions, alternatives, and outdated assumptions.

Do not implement proposed features as approved requirements unless approval is established.

If a conflict materially affects implementation, report it and request clarification.

Never silently override an approved product decision.

## 5. Approved Technology Stack

### Web

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Vercel

### Mobile

- React Native
- Expo
- Expo EAS
- TypeScript
- NativeWind

### Backend and Database

- Supabase PostgreSQL
- Supabase Row Level Security
- Shared backend services
- Background job processing

### Authentication

- Clerk
- Google sign-in
- Apple sign-in
- Supported email authentication

### Payments

- Stripe for web subscriptions
- Platform-compliant mobile subscription purchasing
- Shared server-side subscription entitlements

### Monorepo

- Turborepo
- pnpm
- Shared TypeScript packages

### Development Tools

- Claude Code
- Graphify
- Obsidian
- GitHub

Verify library compatibility, supported versions, and infrastructure requirements before installing packages.

Do not replace major approved technologies without authorization.

## 6. Permanent Canvas Integration Policy

THIS IS A NON-NEGOTIABLE PRODUCT REQUIREMENT.

Campvia integrates with Canvas exclusively through student-provided iCalendar feed URLs.

Students copy their personal Canvas calendar feed link and paste it into Campvia.

### Allowed Canvas Functionality

- Accept a student-provided iCalendar feed URL.
- Securely validate and fetch the feed.
- Import supported dated assignments.
- Import supported calendar events.
- Parse available titles and dates.
- Detect relevant deadline changes.
- Prevent duplicate records.
- Preserve Campvia-local notes and completion status.
- Synchronize periodically.
- Display synchronization status.
- Allow feed replacement and disconnection.

### Prohibited Canvas Functionality

DO NOT implement:

- Canvas REST API integration.
- Canvas GraphQL API integration.
- Canvas OAuth.
- Canvas account login.
- Canvas password collection.
- Institutional Canvas developer keys.
- Canvas API tokens.
- Browser automation that logs into Canvas.
- Alternative account-level Canvas integrations.

Do not suggest adding these as future improvements unless the product owner explicitly changes the policy.

### Canvas Feed Limitations

The iCalendar feed does not reliably provide:

- Student grades.
- Gradebook records.
- Assignment submission status.
- Complete assignment instructions.
- All undated assignments.
- Complete course enrollment information.

Never fabricate or infer these as verified Canvas data.

Any assignment completion status inside Campvia is a local Campvia status, not proof of Canvas submission.

### Security Requirements

Treat the iCalendar feed URL as a sensitive credential.

Implement:

- HTTPS-only retrieval.
- Strict destination validation.
- SSRF protections.
- DNS and redirect validation.
- Private network blocking.
- Request timeouts.
- Response-size limits.
- Encrypted credential storage.
- Server-side fetching.
- User authorization.
- Safe logging.
- Credential removal when disconnected.

Never expose personal feed URLs to other users or client-side public logs.

## 7. Official Campvia Free and Pro Decision

THIS DECISION OVERRIDES OLDER DOCUMENTS.

**Basic Canvas calendar syncing is FREE.**

### Campvia Free

Students receive:

- University onboarding.
- Course and section search at supported universities.
- Basic class schedule builder.
- Unlimited manual assignments.
- Personal tasks.
- Work shift organization.
- Basic unified calendar.
- One Canvas iCalendar feed connection.
- Basic Canvas assignment and event importing.
- Periodic automatic Canvas synchronization.
- Basic assignment reminders.
- Campus events and news.
- GPA calculator.
- Limited AI planning.

### Campvia Pro

Students receive everything in Free, plus:

- Advanced AI study scheduling.
- Intelligent workload optimization.
- Adaptive rescheduling.
- Enhanced deadline intelligence.
- Advanced calendar integrations.
- Multiple supported calendar connections.
- Premium planning automations.
- Advanced productivity analytics.
- Higher AI usage allowances.

### Monetization Rules

- Never require Pro for basic Canvas assignment importing.
- Never require Pro for periodic basic Canvas synchronization.
- Keep unlimited manually entered assignments free.
- Keep core academic planning usable without payment.
- Enforce premium entitlements on the server.
- Never trust frontend subscription state alone.
- Preserve student-created data after Pro expiration.
- Continue free basic Canvas syncing after Pro expiration.
- Never advertise unfinished premium features.

### Proposed Pricing

- Monthly: $4.99
- Annual: $34.99
- Possible seven-day introductory trial

Prices, trial terms, AI allowances, and synchronization frequency require validation and final approval.

Do not hardcode unapproved commercial assumptions as permanent product policy.

## 8. University Course Data Requirements

The first supported university is Texas Tech University.

Build a reusable provider architecture that can support other universities later.

### Course Search

Support verified data for:

- Academic terms.
- Course codes.
- Course names.
- Departments.
- Specific course sections.
- Instructor names where available.
- Meeting schedules.
- Classroom locations.
- Course modalities.
- CRNs where supported.

Distinguish general course catalog records from actual offered semester sections.

### University Data Rules

- Use verified, permitted sources.
- Respect source terms and rate limits.
- Track data freshness.
- Preserve attribution.
- Do not invent sections or instructors.
- Do not fabricate seat availability.
- Do not treat sample data as live university data.
- Provide manual scheduling where automated data is unavailable.

Never falsely suggest Campvia is officially affiliated with Texas Tech or another university.

## 9. AI Architecture and Rules

Campvia AI is the student-facing AI planning assistant.

Claude Code is the development assistant.

These are separate systems.

### Student AI Capabilities

- Daily planning.
- Weekly study schedules.
- Assignment prioritization.
- Study time suggestions.
- Workload analysis.
- Project breakdowns.
- Scheduling conflict detection.
- Recommended schedule adjustments.

### Required AI Behavior

- Use only authorized student information.
- Respect fixed class and work commitments.
- Do not invent assignments or due dates.
- Do not invent university events.
- Do not claim an assignment was submitted through Canvas.
- Distinguish verified facts from recommendations.
- Validate structured output.
- Treat imported text as untrusted data.
- Protect against prompt injection.
- Require student approval for significant calendar changes.

### AI Cost Controls

- Server-side usage limits.
- Per-user allowances.
- Rate limiting.
- Token and cost tracking.
- Request timeouts.
- Spending alerts.
- Abuse prevention.

Free AI usage should be limited but genuinely useful.

Advanced AI capabilities belong to Campvia Pro.

Do not promise unlimited AI usage without approved cost validation.

## 10. Student Privacy and Security

Campvia handles private academic and personal information.

Security requirements apply from Phase 0 onward.

### Authentication and Authorization

- Validate authenticated identity.
- Enforce backend authorization.
- Apply Supabase Row Level Security.
- Prevent cross-user data access.
- Keep privileged credentials server-side.
- Validate all sensitive operations.

### Data Protection

- Protect Canvas feed credentials.
- Minimize collected personal information.
- Secure AI context retrieval.
- Avoid sensitive data in logs.
- Protect environment variables.
- Maintain appropriate retention procedures.
- Support account deletion.
- Review applicable privacy requirements.

### Payment Security

- Verify Stripe webhook signatures.
- Process webhooks idempotently.
- Never store raw payment card numbers.
- Validate mobile purchases server-side.
- Keep subscription entitlements authoritative on the backend.

### General Security

- Validate inputs.
- Protect against SSRF.
- Prevent injection vulnerabilities.
- Review dependencies.
- Follow least-privilege principles.
- Separate development and production environments.
- Do not expose API keys in web or mobile bundles.

Critical security defects block public launch.

## 11. Development Phases

Follow the approved Development Roadmap.

### Phase 0: Project Foundation

- Turborepo and pnpm.
- Next.js foundation.
- Expo foundation.
- Shared TypeScript packages.
- Supabase foundation.
- Clerk integration foundation.
- CI and testing infrastructure.

### Phase 1: Design System

- Website shell.
- Mobile navigation.
- Shared design principles.
- Themes and reusable UI.
- Accessibility foundations.

### Phase 2: Core Academic Planner

- Manual courses.
- Assignments.
- Tasks.
- Work shifts.
- Calendar.
- Basic GPA tools.

### Phase 3: University Course Data

- Texas Tech course search.
- Real sections.
- Verified university providers.
- Schedule conflict detection.

### Phase 4: Canvas Calendar Integration

- Secure iCalendar connection.
- Free basic importing.
- Free periodic synchronization.
- Deadline updates.
- Local progress preservation.

### Phase 5: Campvia AI

- Limited Free planning.
- Advanced Pro study scheduling.
- Workload optimization.
- Usage controls.

### Phase 6: Campus Discovery

- Verified university events.
- Event saving.
- Campus announcements.
- Local discovery.

### Phase 7: Campvia Pro

- Stripe web subscriptions.
- Compliant mobile billing.
- Server-side entitlements.
- Premium automation.

### Phase 8: Security and QA

- Comprehensive integration testing.
- Security hardening.
- Performance.
- Accessibility.
- Cross-platform verification.

### Phase 9: Texas Tech Beta

- Controlled student testing.
- Feedback.
- Bug fixes.
- Reliability measurements.

### Phase 10: Public Launch

- Production website.
- App Store release.
- Google Play release.
- Monitoring and support.

### Phase 11: University Expansion

- Additional verified university providers.
- Advanced academic planning.
- Additional features.

Testing and security are continuous requirements, not activities deferred until Phase 8.

Do not begin a new phase automatically without product-owner authorization.

## 12. Coding Standards

When implementation is authorized:

- Use TypeScript strict mode.
- Follow the established architecture.
- Prefer maintainable, readable code.
- Reuse shared business logic.
- Implement real functionality.
- Validate data at trust boundaries.
- Handle loading and error states.
- Avoid unnecessary dependencies.
- Preserve existing files unless modification is required.
- Avoid unrelated refactors.
- Document important decisions.
- Keep web and mobile behavior consistent.
- Follow accessibility requirements.

Do not create fake buttons, fake payments, fabricated course information, or placeholder functionality presented as complete.

Temporary mock data is allowed for isolated development and tests when clearly labeled.

## 13. Testing and Verification

Run relevant tests before reporting completion.

Depending on the changes, this may include:

- TypeScript checks.
- Linting.
- Unit tests.
- Integration tests.
- End-to-end tests.
- Authentication tests.
- Supabase RLS tests.
- Canvas iCalendar parser tests.
- SSRF security tests.
- Payment webhook tests.
- Subscription entitlement tests.
- AI response validation.
- Cross-platform testing.

Never fabricate test results.

Never claim a test passed if it was not run.

Never hide failures by removing or disabling required tests.

When external services or devices prevent verification, clearly report what remains untested.

Use these statuses accurately:

- NOT STARTED
- IN PROGRESS
- IMPLEMENTED — VERIFICATION PENDING
- BLOCKED
- COMPLETE — VERIFIED

A successful local build does not prove a feature works in production.

## 14. Graphify Operating Rules

Graphify is installed as a project-scoped code intelligence system.

Preserve:

- `.claude/skills/graphify/`
- `.claude/settings.json`
- `.claude/CLAUDE.md`
- Existing Graphify hooks.
- Existing Graphify instructions.
- Graphify-generated knowledge graph files where applicable.

### Before Codebase Changes

Use Graphify queries when a graph exists and the task benefits from dependency or architecture context.

Follow the Graphify rules at the beginning of this file.

### After Codebase Changes

Run:

`graphify update .`

Use the existing Graphify workflow rather than bypassing configured hooks.

Do not delete or replace Graphify configuration without explicit approval.

If Graphify fails, report the actual error and continue only where safe.

Graphify's presence does not mean an application knowledge graph has already been generated.

## 15. Documentation Maintenance

Maintain accurate project documentation.

### `PROJECT_STATE.md`

Update after meaningful implementation milestones.

Record:

- Current phase.
- Verified completed work.
- Files changed.
- Tests performed.
- Unresolved issues.
- Blockers.
- Next approved actions.

### Obsidian

Update relevant notes when:

- A feature is implemented.
- An architecture decision changes.
- A significant limitation is discovered.
- An approved requirement changes.
- A milestone is verified.

Avoid rewriting unrelated notes unnecessarily.

Do not claim implementation is complete merely because the documentation describes it.

## 16. Git and GitHub Rules

- Preserve existing Git history.
- Review changes before committing.
- Do not commit secrets.
- Do not force-push without explicit authorization.
- Do not delete or rewrite Git history without authorization.
- Do not push changes to GitHub without explicit authorization.
- Do not create public repositories without authorization.
- Respect the existing private `campvia` repository.
- Keep commits focused and descriptive.
- Report changed files and test results.

Follow user instructions regarding whether to prepare, commit, or push changes.

## 17. Restricted Actions

Explicit product-owner authorization is required before:

- Beginning application development.
- Starting a new development phase.
- Production deployments.
- Public app releases.
- Destructive database operations.
- Deleting significant project files.
- Rewriting Git history.
- Pushing changes to GitHub.
- Purchasing paid services.
- Enabling billable infrastructure.
- Changing the approved technology stack.
- Changing the Canvas integration policy.
- Changing basic Canvas synchronization from Free to Pro.
- Making major changes to subscription entitlements.

Do not infer approval from general encouragement.

When blocked, identify the exact action requiring approval.

## 18. Development Session Workflow

For every authorized development task:

### Before Implementation

1. Read `CLAUDE.md`.
2. Read `PROJECT_STATE.md`.
3. Read relevant Obsidian documents.
4. Inspect the actual repository.
5. Consult Graphify when appropriate.
6. Identify the approved scope.
7. Explain the implementation plan.
8. Identify external requirements or blockers.

### During Implementation

1. Work within approved scope.
2. Preserve existing functionality.
3. Implement actual behavior.
4. Apply security requirements.
5. Add relevant tests.
6. Validate integrations.
7. Avoid unrelated changes.
8. Track outstanding issues.

### After Implementation

1. Run available tests.
2. Update Graphify after code changes.
3. Update `PROJECT_STATE.md`.
4. Update relevant Obsidian documentation.
5. Summarize changed files.
6. Report verified results.
7. Report failures and blockers.
8. Identify the next recommended step.
9. Wait for authorization before restricted actions.

## 19. Definition of Done

A feature is complete only when:

- Its actual functionality is implemented.
- Student data persists correctly.
- Relevant authorization checks exist.
- Required integrations function.
- Important edge cases are handled.
- Relevant tests have been performed.
- Known limitations are documented.
- No critical security issues remain.
- Existing functionality has not regressed.
- Documentation reflects verified implementation.

A designed screen is not a completed feature.

A passing TypeScript check is not full end-to-end verification.

Mock data is not a verified university integration.

An untested payment flow is not a completed payment integration.

Never label incomplete work as COMPLETE — VERIFIED.

## 20. Current Project Status

Campvia is currently in PRE-DEVELOPMENT.

### Prepared

- Project identity and branding direction.
- Private GitHub repository.
- VS Code development environment.
- Git configuration.
- Obsidian vault.
- Product documentation.
- Technical architecture.
- Development roadmap.
- Research and launch documentation.
- Graphify project integration.
- Claude Code project instructions.
- Canvas calendar-link-only policy.
- Free basic Canvas syncing decision.

### Still Required Before Phase 0

- Reconcile remaining documentation.
- Verify `PROJECT_STATE.md`.
- Verify the local repository.
- Confirm Graphify setup.
- Confirm Claude can access Obsidian.
- Review Git status and commit documentation with authorization.
- Receive explicit Phase 0 authorization.

### Not Yet Implemented

- Next.js application.
- Expo mobile application.
- Supabase database schema.
- Clerk authentication.
- Course scheduling.
- Canvas importing.
- AI planning.
- Campus discovery.
- Subscriptions.
- Production infrastructure.

Do not interpret the proposed folder structure or documentation as implemented application features.

## 21. Final Mandatory Product Rules

1. The public product is Campvia.
2. The initial university is Texas Tech.
3. The website uses Next.js.
4. The mobile application uses React Native and Expo.
5. The database uses Supabase.
6. Authentication uses Clerk.
7. Web subscriptions use Stripe.
8. Canvas uses student-provided iCalendar links ONLY.
9. No Canvas API, OAuth, or Canvas login.
10. One basic Canvas feed and periodic syncing are FREE.
11. Manual assignments and core scheduling are FREE.
12. Advanced AI and planning automation belong to Pro.
13. AI usage must be bounded and cost-controlled.
14. University courses and events must be verified.
15. Student information must be protected.
16. Graphify and Obsidian must be preserved.
17. Documentation must reflect actual implementation.
18. Tests must be reported honestly.
19. No unapproved production deployment or Git push.
20. No implementation begins without explicit authorization.

---

# Campvia Development Mission

Build a secure, polished, genuinely useful college life platform.

Protect student trust.

Keep basic academic organization accessible.

Make advanced AI automation worth paying for.

Build real features, verify them, and document the results.

**Campvia — Your college life, figured out.**

**Current Stage: PRE-DEVELOPMENT**
