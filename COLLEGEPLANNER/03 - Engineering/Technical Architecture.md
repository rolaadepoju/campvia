# Campvia | Technical Architecture

**Version:** 1.1  
**Status:** Approved Architecture Direction, Pre-development  
**Last Updated:** October 19, 2026  
**Product:** Campvia  
**Initial University:** Texas Tech University

**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Feature Specification]] | [[Development Roadmap]] | [[Canvas Integration Research]]

---

## 1. Architecture Overview

Campvia is a cross-platform college life management application consisting of:

- Next.js website hosted on Vercel
    
- React Native applications using Expo
    
- Shared Supabase PostgreSQL database
    
- Clerk authentication with Apple and Google sign-in
    
- Stripe web subscriptions
    
- Platform-compliant mobile subscription purchasing
    
- University-specific course and event integrations
    
- Canvas iCalendar feed synchronization
    
- AI-powered academic and personal planning
    
- Background workers for scheduled operations
    

The website and mobile applications must share the same accounts, academic information, subscription entitlements, and business logic.

### Core Architecture Principles

1. One shared backend across all platforms.
    
2. Secure student data by default.
    
3. Essential planning features remain free.
    
4. Basic Canvas synchronization remains free.
    
5. Advanced AI and automation are Campvia Pro features.
    
6. University information must be verified.
    
7. AI must not fabricate academic information.
    
8. The system must support additional universities.
    
9. Architecture must remain maintainable as Campvia grows.
    
10. Real functionality must be tested before being considered complete.
    

---

## 2. Technology Stack

|Component|Technology|
|---|---|
|Web Frontend|Next.js, React, TypeScript|
|Web Hosting|Vercel|
|Mobile Frontend|React Native, Expo|
|Mobile Builds|Expo EAS|
|Monorepo|Turborepo|
|Package Manager|pnpm|
|Web Styling|Tailwind CSS, shadcn/ui|
|Mobile Styling|NativeWind|
|Database|Supabase PostgreSQL|
|Authentication|Clerk|
|Social Login|Google, Apple|
|Storage|Supabase Storage|
|Realtime|Supabase Realtime|
|Web Payments|Stripe|
|Mobile Payments|Store-compliant implementation|
|AI|Provider-agnostic model API|
|Version Control|GitHub|
|Development Assistant|Claude Code|
|Documentation|Obsidian|
|Code Intelligence|Graphify|

Package compatibility and current platform requirements must be verified before implementation.

---

## 3. Repository Structure

The local development folder is `college planner`.

The public product name is **Campvia**.

```
college planner/
├── apps/
│   ├── web/
│   └── mobile/
├── packages/
│   ├── shared/
│   ├── database/
│   ├── validation/
│   ├── university-data/
│   ├── ai/
│   └── config/
├── supabase/
│   ├── migrations/
│   └── functions/
├── COLLEGEPLANNER/
│   ├── Campvia HQ.md
│   ├── 01 - Product/
│   ├── 02 - Design/
│   ├── 03 - Engineering/
│   ├── 04 - Development/
│   ├── 05 - Research/
│   └── 06 - Launch/
├── .claude/
├── .vscode/
├── CLAUDE.md
├── PROJECT_STATE.md
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

This is the planned application structure.

The existing `COLLEGEPLANNER` Obsidian vault, Graphify configuration, Git history, and project documentation must be preserved.

---

## 4. Authentication Architecture

Campvia will use Clerk to manage authentication across web and mobile.

### Supported Authentication Methods

- Google sign-in
    
- Apple sign-in
    
- Email authentication
    

### Authentication Requirements

1. Users have one identity across all platforms.
    
2. Clerk securely manages authentication sessions.
    
3. Supabase receives verified identity information.
    
4. Row Level Security protects student-owned records.
    
5. All protected backend operations verify authorization.
    
6. Students can manage their sessions.
    
7. Students can delete their accounts.
    
8. Student data remains private between accounts.
    

### Important Security Rules

- Never trust a user ID supplied directly by the frontend.
    
- Never expose privileged database keys.
    
- Validate Clerk JWTs correctly.
    
- Prevent unauthorized profile or account access.
    
- Test cross-user access attempts.
    

**Important:** Google and Apple authentication are for Campvia accounts. They are unrelated to Canvas integration.

---

## 5. Supabase Database Architecture

Campvia will use Supabase PostgreSQL.

### Identity Tables

- `profiles`
    
- `user_preferences`
    
- `notification_preferences`
    

### University Tables

- `universities`
    
- `university_campuses`
    
- `academic_terms`
    
- `departments`
    
- `courses`
    
- `course_sections`
    
- `section_meetings`
    
- `student_enrollments`
    

### Planning Tables

- `assignments`
    
- `personal_tasks`
    
- `task_subtasks`
    
- `study_sessions`
    
- `calendar_events`
    
- `student_goals`
    
- `grade_entries`
    
- `projects`
    

### Integration Tables

- `calendar_connections`
    
- `external_calendar_events`
    
- `external_event_mappings`
    
- `sync_jobs`
    
- `sync_logs`
    

### Campus Discovery Tables

- `campus_events`
    
- `campus_organizations`
    
- `news_sources`
    
- `news_articles`
    
- `saved_events`
    

### Subscription Tables

- `subscriptions`
    
- `billing_customers`
    
- `feature_entitlements`
    
- `billing_events`
    

### AI Tables

- `ai_conversations`
    
- `ai_messages`
    
- `ai_usage_records`
    
- `generated_plans`
    

Final table structures must be validated during database design.

### Database Requirements

- Row Level Security for all student-owned data.
    
- Proper foreign keys and indexes.
    
- Server-side access checks.
    
- Database migrations.
    
- Secure integration credential storage.
    
- Appropriate audit logging.
    
- Reliable data deletion procedures.
    
- Backups and recovery planning.
    

Public university catalogs must remain logically separated from student-owned records.

---

## 6. University Course Data Provider System

Campvia will use a modular university data provider architecture.

Each university provider may support:

- Academic term discovery
    
- Course-code searches
    
- Course descriptions
    
- Course sections
    
- Instructor information
    
- Meeting days and times
    
- Classroom information
    
- University events
    
- Academic deadlines
    
- Relevant campus announcements
    

### Initial University

Texas Tech University.

### Course Data Requirements

Course records must distinguish:

1. General catalog courses.
    
2. Actual semester offerings.
    
3. Specific sections.
    
4. Verified meeting information.
    
5. Enrollment availability where authorized and reliable.
    

### Provider Requirements

- Use authorized sources.
    
- Record data freshness.
    
- Respect source restrictions.
    
- Handle missing information.
    
- Avoid fabricated data.
    
- Support manual entry when necessary.
    

Adding another university should not require restructuring the entire application.

---

## 7. Canvas Calendar Integration

### Permanent Product Decision

**Campvia exclusively uses student-provided Canvas iCalendar feed URLs.**

The following integration methods are prohibited unless the product owner explicitly changes this requirement:

- Canvas API integrations
    
- Canvas OAuth
    
- Canvas account login
    
- Institutional developer-key integrations
    
- Canvas password collection
    
- Alternative Canvas account-level integrations
    

### Official Free Plan Requirement

**Basic Canvas calendar importing and periodic automatic synchronization are FREE.**

A free Campvia account may connect one Canvas calendar feed.

Students do not need Campvia Pro to import supported assignments or receive normal periodic updates.

### Connection Workflow

1. Student opens Canvas.
    
2. Student copies their personal calendar feed URL.
    
3. Student pastes the URL into Campvia.
    
4. Backend validates the URL.
    
5. Campvia securely retrieves the calendar.
    
6. Calendar data is parsed.
    
7. Events and dated assignments are normalized.
    
8. Student previews the imported information.
    
9. Imported records are stored in Supabase.
    
10. Periodic synchronization begins.
    

### Synchronization Requirements

- Detect newly added assignments.
    
- Detect changed deadlines.
    
- Detect supported calendar events.
    
- Prevent duplicate records.
    
- Preserve student notes.
    
- Preserve local assignment progress.
    
- Handle recurring events.
    
- Record synchronization status.
    
- Handle transient failures.
    
- Allow link replacement.
    
- Allow integration disconnection.
    

### Security Requirements

The feed URL is a sensitive access credential.

Campvia must:

- Require HTTPS.
    
- Validate destination hosts.
    
- Prevent server-side request forgery.
    
- Validate DNS resolution and redirects.
    
- Block private and internal destinations.
    
- Limit response sizes.
    
- Use request timeouts.
    
- Encrypt saved calendar credentials.
    
- Prevent credentials appearing in logs.
    
- Restrict access to authorized backend services.
    
- Delete credentials when disconnected.
    

### Canvas Limitations

Calendar feeds do not reliably include:

- Student grades.
    
- Assignment submission status.
    
- Complete assignment details.
    
- Gradebook records.
    
- All undated assignments.
    
- Complete course enrollment information.
    

Campvia must not claim access to these records through the calendar feed.

### Free and Pro Boundaries

**Campvia Free:**

- One Canvas calendar feed.
    
- Basic assignment and event importing.
    
- Periodic automatic synchronization.
    
- Basic deadline reminders.
    
- Local assignment completion tracking.
    

**Campvia Pro:**

- Advanced AI study scheduling using imported assignments.
    
- Intelligent workload optimization.
    
- Advanced deadline-change notifications.
    
- Automated planning recommendations.
    
- Additional supported calendar integrations.
    
- Premium planning automation.
    

Pro does not replace or remove the basic free Canvas connection.

### Background Synchronization

Proposed free synchronization interval: approximately 60 minutes, subject to testing and source restrictions.

Sync schedules must be configurable and must not guarantee real-time Canvas updates.

---

## 8. Unified Scheduling Architecture

Campvia's unified calendar will combine:

- Class meetings
    
- Assignments
    
- Exams
    
- Study sessions
    
- Work shifts
    
- Personal appointments
    
- Projects
    
- Saved campus events
    
- Supported connected calendar events
    

### Event Categories

**Fixed Events**

Classes, work shifts, appointments, and other commitments that should not be moved automatically.

**Flexible Events**

Study sessions, personal tasks, and student-approved planning blocks.

### Requirements

- Consistent timestamp storage.
    
- Correct timezone conversions.
    
- Academic term support.
    
- Recurring events.
    
- Conflict detection.
    
- Event source tracking.
    
- Calendar filters.
    
- Student-approved schedule changes.
    

### AI Integration

AI may propose modifications to flexible events, but significant changes require student confirmation.

Fixed class meetings must not be silently moved.

---

## 9. Campvia AI Architecture

Campvia AI is the intelligent assistant used by students.

It is separate from Claude Code, which develops the application.

### AI Workflow

1. Student submits a planning request.
    
2. Backend validates authentication.
    
3. Backend checks AI usage allowance.
    
4. Relevant authorized scheduling data is retrieved.
    
5. A minimal, structured planning context is prepared.
    
6. The AI model generates a recommendation.
    
7. Server validates the response.
    
8. Student reviews suggested changes.
    
9. Approved calendar changes are saved.
    

### Free AI

Free students receive limited AI planning.

Examples:

- Simple daily planning.
    
- Basic assignment prioritization.
    
- Limited scheduling recommendations.
    

### Campvia Pro AI

Pro students receive additional capabilities:

- Advanced weekly study plans.
    
- Intelligent workload balancing.
    
- Adaptive scheduling recommendations.
    
- Exam preparation scheduling.
    
- Advanced project breakdowns.
    
- Higher usage allowances.
    
- Premium automation.
    

### AI Security Requirements

- Authenticate and authorize every request.
    
- Do not expose private student records across accounts.
    
- Minimize information sent to model providers.
    
- Treat imported content as untrusted.
    
- Prevent prompt injection from controlling application operations.
    
- Validate structured AI output.
    
- Require confirmation for important calendar changes.
    
- Enforce server-side usage limits.
    
- Track token consumption and API costs.
    

### Model Architecture

The AI integration must be provider-agnostic where practical.

Switching the selected AI model should not require rewriting the entire planning system.

Use lower-cost models for straightforward operations and stronger models when justified by task complexity.

---

## 10. Campus Events and News Pipeline

Campvia will collect authorized university-specific information.

### Potential Sources

- Official university event calendars.
    
- University academic calendars.
    
- Approved event feeds.
    
- Student organization sources.
    
- Licensed local event providers.
    
- Authorized local news sources.
    
- Public announcements with permitted reuse.
    

### Data Processing Workflow

1. Retrieve source information.
    
2. Validate records.
    
3. Normalize dates and locations.
    
4. Identify duplicates.
    
5. Preserve original source URLs.
    
6. Categorize events.
    
7. Generate summaries where appropriate.
    
8. Store verified records.
    
9. Display relevant results to students.
    
10. Refresh or remove outdated records.
    

### AI Usage

AI may:

- Categorize events.
    
- Summarize articles.
    
- Recommend events.
    
- Prepare personalized campus briefings.
    

AI must never invent official events or dates.

### Performance

Shared campus information should be retrieved and processed centrally rather than separately for every student.

---

## 11. Campvia Free and Pro Architecture

### Official Monetization Decision

**Essential academic organization remains FREE. Advanced AI and automation are premium.**

### Campvia Free Entitlements

- Course and section search.
    
- Class schedule builder.
    
- Unlimited manual assignments.
    
- Personal tasks.
    
- Basic calendar.
    
- One Canvas calendar feed.
    
- Basic Canvas importing.
    
- Periodic automatic Canvas syncing.
    
- Basic notifications.
    
- Campus events and news.
    
- GPA calculator.
    
- Limited AI planning.
    

### Campvia Pro Entitlements

- Everything in Free.
    
- Advanced AI study scheduling.
    
- Intelligent workload optimization.
    
- Adaptive rescheduling.
    
- Enhanced deadline-change intelligence.
    
- Advanced calendar integrations.
    
- Premium productivity analytics.
    
- Higher AI usage limits.
    
- Advanced planning automations.
    

### Proposed Pricing

- Monthly: $4.99.
    
- Annual: $34.99.
    
- Potential seven-day trial.
    

These are proposed commercial terms and may be adjusted after testing.

### Entitlement Architecture

Subscription access must be centrally managed.

The backend determines which capabilities a user may access.

Frontend state must never be sufficient to grant premium access.

### Subscription Expiration

When Pro expires:

- Existing assignments remain accessible.
    
- Student-created schedules remain available.
    
- Canvas basic synchronization continues for eligible free users.
    
- Manual task management remains available.
    
- Premium automation becomes unavailable.
    
- Student data is not deleted merely because Pro expires.
    

---

## 12. Payments Architecture

### Website Payments

Stripe handles:

- Checkout
    
- Recurring subscriptions
    
- Payment status
    
- Billing portal
    
- Cancellations
    
- Subscription updates
    
- Verified payment webhooks
    

### Mobile Payments

Use purchasing mechanisms that satisfy applicable Apple App Store and Google Play requirements.

Store purchases, if used, must be verified by trusted backend services.

### Shared Subscription Status

A valid Campvia subscription should be recognized across supported platforms under applicable store rules.

### Required Protections

- Verified payment events.
    
- Idempotent webhook processing.
    
- No simulated payment success in production.
    
- Reliable cancellation handling.
    
- Accurate renewal and expiration dates.
    
- Protection from entitlement manipulation.
    
- Avoidance of accidental duplicate subscriptions.
    

---

## 13. Background Workers

Background processing will support:

- Free Canvas calendar synchronization.
    
- University course catalog refreshes.
    
- University event ingestion.
    
- Local news processing.
    
- Deadline change detection.
    
- Scheduled notifications.
    
- Subscription reconciliation.
    
- Failed-job retries.
    

### Required Infrastructure

- Durable queues.
    
- Scheduled jobs.
    
- Safe retry behavior.
    
- Idempotency.
    
- Rate limiting.
    
- Execution monitoring.
    
- Error logging.
    
- Cost controls.
    

A production-grade background processing solution must be selected during implementation.

Long-running synchronization must not depend on a student keeping Campvia open.

---

## 14. Notifications

Campvia should support:

- Assignment reminders.
    
- Upcoming exams.
    
- Class reminders.
    
- Study-session reminders.
    
- Saved event reminders.
    
- Confirmed deadline changes.
    
- Important account and billing notices.
    

### Free Notifications

- Basic assignment reminders.
    
- Standard schedule reminders.
    
- Essential account notifications.
    

### Pro Notifications

- Enhanced deadline-change intelligence.
    
- Advanced scheduling recommendations.
    
- Premium workload warnings.
    

### Requirements

- User preferences.
    
- Quiet hours.
    
- Timezone awareness.
    
- Duplicate prevention.
    
- Proper permission management.
    
- Reliable delivery handling.
    

Do not advertise guaranteed notification delivery.

---

## 15. Development and Testing Standards

Campvia must include:

- Strict TypeScript.
    
- Shared validation schemas.
    
- Environment variable protection.
    
- Database migrations.
    
- Unit tests.
    
- Integration tests.
    
- End-to-end tests.
    
- Authentication testing.
    
- Supabase authorization testing.
    
- Stripe webhook testing.
    
- Canvas iCalendar parsing tests.
    
- AI output validation.
    
- Mobile navigation testing.
    
- Accessibility testing.
    
- Error monitoring.
    

### Testing Principles

- Test real application behavior.
    
- Never fabricate passing tests.
    
- Do not disable tests to hide bugs.
    
- Report incomplete verification.
    
- Preserve existing functionality.
    
- Verify security-sensitive integrations.
    
- Maintain cross-platform consistency.
    

---

## 16. Deployment Environments

Campvia should maintain three environments.

### Local Development

Used for:

- Feature implementation.
    
- Developer testing.
    
- Mock data.
    
- Test credentials.
    
- Local debugging.
    

### Staging

Used for:

- Integration testing.
    
- Release candidate validation.
    
- Payment testing.
    
- Mobile beta testing.
    
- Deployment verification.
    

### Production

Used for:

- Real student accounts.
    
- Live application data.
    
- Verified subscriptions.
    
- Real integrations.
    
- Operational monitoring.
    

### Deployment Rules

- Keep secrets out of Git.
    
- Separate test and live credentials.
    
- Require authorization for production deployment.
    
- Verify migrations before release.
    
- Provide rollback procedures.
    
- Monitor critical application errors.
    

---

## 17. Claude Code and Graphify Integration

Claude Code is Campvia's primary AI development assistant.

Graphify is installed as a project-scoped code intelligence skill.

### Before Development

Claude must:

1. Read root `CLAUDE.md`.
    
2. Read `PROJECT_STATE.md`.
    
3. Review the relevant Obsidian documentation.
    
4. Inspect the actual repository.
    
5. Check the current development phase.
    
6. Review Graphify information where useful.
    
7. Identify implementation risks.
    

### During Development

Claude must:

- Follow approved product requirements.
    
- Use Canvas iCalendar links only.
    
- Keep basic Canvas synchronization free.
    
- Apply premium restrictions to advanced AI and automation.
    
- Preserve existing files.
    
- Maintain web and mobile consistency.
    
- Follow security requirements.
    
- Implement actual functionality.
    
- Run tests.
    

### After Development

Claude must:

- Update `PROJECT_STATE.md`.
    
- Update relevant Obsidian documentation.
    
- Record important architectural decisions.
    
- Refresh Graphify when appropriate.
    
- Report verified results and unresolved issues.
    
- Prepare changes for Git review.
    

### Authorization Boundaries

Claude must not independently:

- Deploy to production.
    
- Delete significant project components.
    
- Perform destructive production database operations.
    
- Purchase services.
    
- Change the approved Canvas integration method.
    
- Change approved Free/Pro feature access.
    
- Push Git changes without authorization.
    

---

## 18. Architecture Principles

1. Maintain one coherent cross-platform product.
    
2. Protect private student information.
    
3. Keep essential planning accessible for free.
    
4. Make AI automation genuinely useful.
    
5. Use verified university information.
    
6. Avoid unnecessary infrastructure complexity.
    
7. Prefer maintainable shared business logic.
    
8. Keep billing decisions server-side.
    
9. Respect student control over schedules.
    
10. Test features before declaring them finished.
    
11. Preserve Obsidian documentation and Git history.
    
12. Build for future university expansion.
    
13. Maintain clear data-source attribution.
    
14. Monitor infrastructure and AI expenses.
    
15. Prioritize reliability over feature quantity.
    

---

## 19. Final Approved Architecture Decisions

|Decision|Approved Direction|
|---|---|
|Public Product Name|Campvia|
|Development Folder|college planner|
|Initial University|Texas Tech University|
|Website|Next.js|
|Website Hosting|Vercel|
|Mobile|React Native + Expo|
|Database|Supabase PostgreSQL|
|Authentication|Clerk|
|Social Sign-In|Google + Apple|
|Web Payments|Stripe|
|Canvas Integration|iCalendar link only|
|Canvas API|Not supported|
|Canvas OAuth|Not supported|
|Basic Canvas Sync|Free|
|Course Schedule Builder|Free|
|Manual Assignments|Free|
|Basic Campus Discovery|Free|
|Basic AI|Limited Free|
|Advanced AI Planning|Campvia Pro|
|Advanced Automation|Campvia Pro|
|Proposed Monthly Price|$4.99|
|Proposed Annual Price|$34.99|
|Documentation|Obsidian|
|AI Developer|Claude Code|
|Code Intelligence|Graphify|
|Version Control|GitHub|

Pricing, sync frequency, AI allowances, and specific background infrastructure must be validated before production.

---

## 20. Current Implementation Status

**Stage:** Phase 0 (Project Foundation) IMPLEMENTED — VERIFICATION PENDING, authorized October 20, 2026. Verified progress is recorded in `PROJECT_STATE.md`.

### Phase 0 Implementation Decisions (October 20, 2026)

These refine the approved stack above; no approved technology was replaced.

- **Monorepo:** pnpm workspaces + Turborepo. Packages: `shared` (constants/types), `validation` (Zod schemas), `database` (typed Supabase access), `config` (TypeScript/ESLint). `university-data` and `ai` packages are deferred to Phases 3 and 5. Shared packages compile to ESM (`dist/`).
- **Web:** Next.js 16 App Router with Cache Components, Tailwind CSS v4, shadcn/ui (Base UI). Auth checks are resource-based (each page, layout, Server Action); `proxy.ts` only establishes the Clerk context.
- **Mobile:** Expo SDK 57 (React Native 0.86) with Expo Router and NativeWind v4. SDK 57 was chosen over the newer SDK 58 because App Store Expo Go supports only SDK 57 until its SDK 58 build ships; plan an SDK 58 upgrade.
- **Authentication:** Clerk (`@clerk/nextjs`, `@clerk/expo`). Mobile uses Clerk's hosted Account Portal for sign-in in Expo Go; native Google/Apple sign-in requires a development build. Mobile sessions are stored with `expo-secure-store`.
- **Clerk ↔ Supabase:** Supabase third-party auth with Clerk session tokens (the deprecated JWT-template integration is not used). Clients pass the Clerk token through supabase-js `accessToken`; only Supabase publishable keys are used by the apps.
- **Identity model:** Clerk user IDs are stored as `text` ownership columns defaulting to `auth.jwt() ->> 'sub'`. Application code never supplies user IDs; RLS policies compare `user_id = (select auth.jwt() ->> 'sub')`.
- **Database:** Migrations live in `supabase/migrations/` and are applied to hosted `campvia-dev` only with approval. Phase 0 defines one development-only table (`dev_smoke_tests`) to verify identity and RLS; it is not part of the product schema and must be removed before beta.
- **Environments:** Local development uses the hosted `campvia-dev` project (no local Docker stack). Public variables (`NEXT_PUBLIC_*`, `EXPO_PUBLIC_*`) are restricted to publishable keys by validation schemas.
- **Testing layers:** migrations are validated offline against PGlite with Supabase role stand-ins (`packages/database/src/migrations.test.ts`); live RLS is verified against `campvia-dev` with real Clerk session tokens for two development test users (`pnpm test:integration`); web server-side authorization is verified against a running web server (`check:web-auth`).
- **Web rendering with Clerk:** Clerk's server-side control components (for example `<Show>`) read the request and must sit inside `<Suspense>` under Cache Components.

### Completed

- Development environment configured.
    
- GitHub repository initialized.
    
- Obsidian documentation created.
    
- Graphify installed.
    
- Claude instructions prepared.
    
- Product requirements documented.
    
- Architecture direction established.
    
- Canvas-link-only decision approved.
    
- Free basic Canvas synchronization approved.
    
- Phase 0 local foundation (monorepo, Next.js and Expo foundations, shared packages, Clerk and Supabase client foundations, CI workflow); external verification pending per `PROJECT_STATE.md`.
    

### Not Yet Implemented

- Product database schema (only the development-only smoke-test table exists; applied to `campvia-dev` on October 20, 2026 and verified with live RLS tests).
    
- Verified interactive Clerk sign-in in the browser and on device (server-side Clerk ↔ Supabase authentication and RLS are verified; see `PROJECT_STATE.md`).
    
- Course schedule builder.
    
- Canvas importer.
    
- Background synchronization.
    
- AI assistant.
    
- Campus discovery.
    
- Stripe subscription processing.
    
- Production infrastructure.
    

### Next Milestone

Complete Phase 0 verification (iPhone Expo Go test, interactive browser sign-in, first GitHub Actions run).

---

# Campvia Architecture Principle

**Build one secure, intelligent, scalable college life platform with shared data, a polished website, and native mobile experiences.**

The foundation must support long-term growth without compromising student privacy, academic accuracy, or the free student experience.

**Campvia**

_Your college life, figured out._

**Current Status: Pre-development.**