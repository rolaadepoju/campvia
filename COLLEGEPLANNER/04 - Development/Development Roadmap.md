# Campvia | Master Development Roadmap

**Version:** 1.1  
**Status:** Pre-development  
**Last Updated:** October 19, 2026  
**Product:** Campvia  
**Tagline:** Your college life, figured out.  
**Initial University:** Texas Tech University

**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Feature Specification]] | [[Technical Architecture]] | [[Design System]] | [[Claude Operating Rules]] | [[Beta Testing Plan]] | [[Final Launch Checklist]]

---

## 1. Development Mission

Build Campvia into a secure, polished, cross-platform college life application that students can depend on to manage academics, schedules, assignments, work, personal responsibilities, and campus activities.

Development will follow structured phases with clear deliverables, testing requirements, and approval checkpoints.

The objective is not simply to create screens. Every major feature must function correctly, persist data reliably, and integrate with the rest of the application.

### Core Development Rules

1. Build real functionality, not fake demonstrations.
    
2. Follow approved product requirements.
    
3. Preserve existing code and documentation.
    
4. Keep essential planning features free.
    
5. Keep basic Canvas iCalendar synchronization free.
    
6. Reserve advanced AI and automation for Campvia Pro.
    
7. Use verified university information only.
    
8. Protect private student data.
    
9. Test before declaring features complete.
    
10. Keep website and mobile applications consistent.
    
11. Update project documentation as development progresses.
    
12. Require explicit authorization before production deployments and destructive operations.
    

---

## 2. Development Technology Stack

|Component|Technology|
|---|---|
|Website|Next.js + TypeScript|
|Hosting|Vercel|
|Mobile|React Native + Expo|
|Mobile Builds|Expo EAS|
|Monorepo|Turborepo|
|Package Manager|pnpm|
|Database|Supabase PostgreSQL|
|Authentication|Clerk|
|Social Login|Google and Apple|
|Web Payments|Stripe|
|Mobile Billing|Platform-compliant implementation|
|Styling (Web)|Tailwind CSS + shadcn/ui|
|Styling (Mobile)|NativeWind|
|AI|Provider-agnostic API|
|Documentation|Obsidian|
|AI Developer|Claude Code|
|Code Intelligence|Graphify|
|Version Control|GitHub|

Architecture decisions must be checked for compatibility before implementation.

---

## 3. Development Phase Overview

|Phase|Focus|Status|
|---|---|---|
|0|Project Foundation|Implemented — Verification Pending (authorized October 20, 2026)|
|1|Design System and Navigation|Not Started|
|2|Core Academic Planner|Not Started|
|3|University Course Data|Not Started|
|4|Canvas Calendar Integration|Not Started|
|5|Campvia AI|Not Started|
|6|Campus Discovery|Not Started|
|7|Campvia Pro and Billing|Not Started|
|8|Security, Testing and Optimization|Not Started|
|9|Texas Tech Beta|Not Started|
|10|Public Launch|Not Started|
|11|University Expansion|Not Started|

These are logical development phases, not a commitment to a particular calendar schedule.

Some foundational security, tests, and design work must occur throughout earlier phases.

A phase must not be considered complete until its acceptance criteria have been verified.

---

# PHASE 0 | PROJECT FOUNDATION

**Objective:** Establish the real Campvia codebase and supporting development infrastructure.

## Deliverables

### Monorepo

- Initialize Turborepo.
    
- Configure pnpm workspaces.
    
- Establish consistent TypeScript configuration.
    
- Create shared packages.
    
- Configure linting and formatting.
    
- Establish environment variable conventions.
    

### Website Foundation

- Initialize Next.js application.
    
- Configure application routing.
    
- Set up Tailwind CSS.
    
- Install and configure shadcn/ui.
    
- Establish development and production build scripts.
    

### Mobile Foundation

- Initialize Expo application.
    
- Configure React Native routing.
    
- Configure NativeWind.
    
- Establish iOS and Android build settings.
    
- Test startup on a supported development environment.
    

### Database Foundation

- Configure Supabase.
    
- Create initial migrations.
    
- Define database access patterns.
    
- Configure Row Level Security.
    
- Establish local and staging database procedures.
    

### Authentication Foundation

- Configure Clerk.
    
- Implement foundational authentication for web.
    
- Prepare mobile authentication integration.
    
- Establish secure Clerk-to-Supabase identity mapping.
    

### Developer Tooling

- Configure automated checks.
    
- Establish GitHub CI.
    
- Preserve existing Graphify configuration.
    
- Verify Claude Code can read Obsidian documentation.
    
- Create initial architecture tests.
    
- Record development commands.
    

## Acceptance Criteria

- Web application starts.
    
- Mobile application starts in a supported development environment.
    
- Shared packages compile.
    
- TypeScript validation passes.
    
- Linting passes.
    
- Database migrations run.
    
- Basic authentication integration is verified where implemented.
    
- No production secrets are committed.
    
- CI checks run successfully.
    
- `PROJECT_STATE.md` is updated.
    

**Completion Requirement:** Working development infrastructure, not just empty folders.

**Approval:** Explicit authorization is required before Claude begins this phase. **Authorized by the product owner on October 20, 2026.** Verified progress and remaining blockers are tracked in `PROJECT_STATE.md`.

**Phase 0 verification status (October 20, 2026):**

- [x] Web application starts (dev and production).
- [x] Mobile application starts in Expo Go on iPhone (user-verified).
- [x] Shared packages compile.
- [x] TypeScript validation passes.
- [x] Linting passes.
- [x] Database migrations run (development-only migration applied to `campvia-dev` with approval).
- [x] Basic authentication verified: live RLS tests 9/9, web server-side authorization 15/15, real browser and iPhone sign-in, data access, and sign-out (user-verified).
- [x] No production secrets committed (nothing committed yet; pre-commit scan clean).
- [ ] CI checks run successfully (workflow prepared; first run requires an authorized push).
- [x] `PROJECT_STATE.md` updated.

---

# PHASE 1 | DESIGN SYSTEM AND APPLICATION SHELL

**Objective:** Build Campvia's visual foundation and primary application navigation.

## Website

- Responsive application shell.
    
- Sidebar navigation.
    
- Dashboard layout.
    
- Header and account controls.
    
- Light mode.
    
- Dark mode.
    
- Reusable UI components.
    
- Loading states.
    
- Empty states.
    
- Error states.
    

## Mobile

- Native-feeling navigation.
    
- Bottom tab bar.
    
- Stack navigation.
    
- Consistent branding.
    
- Touch-friendly components.
    
- Safe-area handling.
    
- Light and dark mode.
    

## Design Components

- Buttons.
    
- Inputs.
    
- Cards.
    
- Modals.
    
- Dialogs.
    
- Navigation elements.
    
- Date selectors.
    
- Calendar elements.
    
- Notification components.
    
- Form validation messages.
    
- Accessible status indicators.
    

## Main Navigation

**Desktop**

- Home
    
- Planner
    
- My Classes
    
- Assignments
    
- Campus
    
- Campvia AI
    
- Work & Projects
    

**Mobile**

- Home
    
- Planner
    
- Campus
    
- AI
    
- Profile
    

## Acceptance Criteria

- Navigation works.
    
- Pages have coherent layouts.
    
- Responsive behavior is tested.
    
- Mobile touch interactions work.
    
- Accessible focus states exist.
    
- Light and dark themes function.
    
- Components follow the design system.
    
- No misleading or nonfunctional interface elements are presented as finished features.
    

**Important:** Application screens may initially be incomplete during this phase, but incomplete functionality must remain clearly identified.

---

# PHASE 2 | CORE ACADEMIC PLANNER

**Objective:** Build the essential tools that make Campvia useful without external integrations.

## Student Profile

- University selection.
    
- Academic term selection.
    
- Time zone configuration.
    
- Profile preferences.
    
- Basic onboarding.
    

## Course Management

- Add courses manually.
    
- Edit course information.
    
- Remove courses.
    
- Assign course colors.
    
- Set class meeting times.
    
- Support multiple weekly meeting patterns.
    

## Assignment Management

- Create assignments.
    
- Edit assignments.
    
- Delete assignments.
    
- Set due dates.
    
- Set priorities.
    
- Add descriptions.
    
- Associate assignments with courses.
    
- Track local completion.
    
- Add subtasks.
    
- Organize upcoming deadlines.
    

## Personal Task Management

- Personal tasks.
    
- Work shifts.
    
- Recurring responsibilities.
    
- Projects.
    
- Milestones.
    
- Custom reminders.
    

## Unified Calendar

- Daily view.
    
- Weekly view.
    
- Monthly view.
    
- Agenda view.
    
- Class schedule.
    
- Assignment deadlines.
    
- Personal events.
    
- Work shifts.
    
- Study sessions.
    

## Academic Tools

- Basic GPA calculator.
    
- Manual grade entries.
    
- Semester organization.
    

## Cross-Platform Requirements

- Shared backend records.
    
- Student-owned data protections.
    
- Consistent date handling.
    
- Secure account access.
    
- Reliable data persistence.
    

## Monetization

**All core manual planning features are FREE.**

## Acceptance Criteria

- Student can create a complete semester manually.
    
- Student can add and edit assignments.
    
- Student can organize work and personal tasks.
    
- Weekly schedule displays correctly.
    
- Data persists after logout and login.
    
- Cross-account data isolation is tested.
    
- Supported web and mobile experiences use consistent records.
    
- Basic functionality does not require Campvia Pro.
    

**Completion Requirement:** A student can genuinely organize school and personal responsibilities without connecting Canvas or paying.

---

# PHASE 3 | UNIVERSITY COURSE DATA

**Objective:** Add real university-specific course searching and section selection.

## Initial University

Texas Tech University.

## University Data Provider

Create an extensible provider architecture for:

- University catalogs.
    
- Academic terms.
    
- Departments.
    
- Course codes.
    
- Course titles.
    
- Course sections.
    
- Instructors.
    
- Meeting schedules.
    
- Classroom locations.
    
- Course modalities.
    

## Course Search

- Search by code.
    
- Search by name.
    
- Filter by department.
    
- Select term.
    
- View verified sections.
    
- Add selected sections to the timetable.
    

## Schedule Builder

- Visual course blocks.
    
- Conflict detection.
    
- Lab support.
    
- Multiple meeting patterns.
    
- Online classes.
    
- Manual corrections.
    
- Section replacement.
    

## Data Source Requirements

- Research authorized university sources.
    
- Verify permitted access.
    
- Respect rate limits.
    
- Track data freshness.
    
- Distinguish catalog information from actual sections.
    
- Do not invent data.
    
- Retain manual course entry.
    

## Monetization

**Basic university course search and class scheduling are FREE.**

## Acceptance Criteria

- Texas Tech data source is verified and permitted.
    
- Real course search works where authorized data exists.
    
- Actual sections are accurately represented.
    
- Schedule conflict detection works.
    
- Source freshness is displayed.
    
- Unsupported data is not fabricated.
    
- Manual scheduling remains functional.
    

**Important:** Automated course searching cannot be declared complete if only sample data or general catalog information is available.

---

# PHASE 4 | CANVAS CALENDAR INTEGRATION

**Objective:** Import Canvas calendar assignments and events securely.

## Permanent Integration Decision

**Canvas iCalendar feed URLs ONLY.**

The following are not permitted:

- Canvas API integration.
    
- Canvas OAuth.
    
- Canvas account login.
    
- Institutional developer keys.
    
- Collection of Canvas passwords.
    
- Alternative Canvas account-level integrations.
    

## Connection Workflow

- Provide instructions for locating Canvas calendar links.
    
- Accept a student-provided URL.
    
- Validate URL format.
    
- Apply SSRF protections.
    
- Fetch the feed server-side.
    
- Parse supported iCalendar content.
    
- Normalize events and assignment information.
    
- Preview imported items.
    
- Store records safely.
    
- Begin periodic synchronization.
    

## Free Canvas Features

**Included with Campvia Free:**

- One Canvas iCalendar feed.
    
- Supported dated assignment importing.
    
- Basic event importing.
    
- Periodic automatic synchronization.
    
- Deadline updates.
    
- Local assignment completion tracking.
    
- Basic assignment reminders.
    
- Connection management.
    

## Synchronization

- Import new items.
    
- Update changed deadlines.
    
- Prevent duplication.
    
- Preserve student notes.
    
- Preserve local completion status.
    
- Handle recurrence where supported.
    
- Retry transient failures safely.
    
- Display last successful refresh.
    
- Allow disconnection.
    
- Remove stored connection credentials when disconnected.
    

## Security

- HTTPS-only retrieval.
    
- Destination host validation.
    
- DNS and redirect checks.
    
- SSRF protection.
    
- Response-size limits.
    
- Timeouts.
    
- Encrypted feed credentials.
    
- Backend-only credential access.
    
- Secure logs.
    
- User-level authorization.
    

## Known Limitations

Canvas calendar feeds do not reliably provide:

- Grades.
    
- Submission statuses.
    
- Gradebook information.
    
- Full assignment instructions.
    
- All undated assignments.
    

Campvia must communicate these limitations honestly.

## Sync Cadence

A one-hour synchronization interval is a proposed starting point.

The final interval must be determined through testing, resource costs, and source restrictions.

Never advertise guaranteed real-time synchronization.

## Acceptance Criteria

- A real supported Canvas feed imports correctly.
    
- New assignments appear.
    
- Changed deadlines are reflected.
    
- Repeated syncs do not create duplicates.
    
- User notes survive syncing.
    
- Feed credentials remain protected.
    
- Malicious URLs are blocked.
    
- Students can disconnect.
    
- Basic integration works on the Free plan.
    
- No Canvas API or OAuth functionality is introduced.
    

**Completion Requirement:** Reliable, secure, free basic Canvas syncing.

---

# PHASE 5 | CAMPVIA AI

**Objective:** Turn Campvia into an intelligent planning assistant.

## AI Foundation

- Authenticated AI endpoints.
    
- Authorized student data retrieval.
    
- Shared scheduling context.
    
- Structured model requests.
    
- Validated responses.
    
- Usage tracking.
    
- Spending limits.
    
- Error handling.
    

## Campvia Free AI

- Limited daily planning.
    
- Basic assignment prioritization.
    
- Simple study recommendations.
    
- Limited conversational planning.
    

Usage allowances must be determined through cost testing.

## Campvia Pro AI

- Advanced weekly study planning.
    
- Intelligent workload optimization.
    
- Adaptive schedule recommendations.
    
- Exam preparation planning.
    
- Complex project breakdowns.
    
- Enhanced study-time allocation.
    
- Premium automation.
    
- Higher but bounded AI usage allowances.
    

## Scheduling Rules

- Respect fixed class times.
    
- Respect work commitments.
    
- Consider assignment deadlines.
    
- Account for time zones.
    
- Identify scheduling conflicts.
    
- Avoid unrealistic workloads.
    
- Request approval for significant calendar changes.
    

## AI Safety and Reliability

- Never invent assignments.
    
- Never invent deadlines.
    
- Never claim Canvas submission status.
    
- Treat imported content as untrusted.
    
- Validate generated structured data.
    
- Protect private student information.
    
- Prevent cross-user data access.
    
- Defend against prompt injection.
    

## Cost Management

- Per-user quotas.
    
- Model usage tracking.
    
- Appropriate model selection.
    
- Request limits.
    
- Rate limiting.
    
- Cost alerts.
    
- Abuse protection.
    

## Acceptance Criteria

- Free AI planning works within established limits.
    
- Pro features are enforced server-side.
    
- AI produces plans from real authorized data.
    
- Fixed class commitments are preserved.
    
- Important calendar changes require approval.
    
- Usage limits cannot be bypassed.
    
- AI costs can be monitored.
    
- Model errors do not corrupt student records.
    

**Completion Requirement:** Useful scheduling assistance that students can trust.

---

# PHASE 6 | CAMPUS DISCOVERY

**Objective:** Help students discover verified events, opportunities, and news around campus.

## Features

- Campus event listings.
    
- Event categories.
    
- Event search.
    
- Event details.
    
- Saved events.
    
- Calendar integration.
    
- Event reminders.
    
- Campus announcements.
    
- Relevant local news.
    
- Source attribution.
    

## Initial Focus

Texas Tech University and relevant Lubbock activities.

## Data Requirements

- Approved or otherwise permitted sources.
    
- Correct dates and time zones.
    
- Reliable event locations.
    
- Duplicate prevention.
    
- Source freshness.
    
- Canceled event handling.
    
- Clear university affiliation information.
    

## AI Features

- Event categorization.
    
- Personalized recommendations.
    
- Article summaries.
    
- Campus briefings.
    

All summaries must be grounded in real retrieved information.

## Monetization

**Basic campus discovery is FREE.**

## Acceptance Criteria

- Verified events display correctly.
    
- Event dates and locations are accurate.
    
- Original source links are available.
    
- Students can save events.
    
- Saved events appear in the planner.
    
- Expired and canceled events are handled.
    
- AI does not fabricate campus information.
    

---

# PHASE 7 | CAMPVIA PRO AND BILLING

**Objective:** Introduce sustainable premium subscriptions without restricting essential academic planning.

## Official Monetization Policy

**Basic Canvas syncing is FREE. Advanced AI and automation are Campvia Pro.**

## Free Plan

- Course scheduling.
    
- Unlimited manual assignments.
    
- Personal task management.
    
- Basic unified calendar.
    
- One Canvas iCalendar connection.
    
- Basic Canvas importing.
    
- Periodic automatic syncing.
    
- Basic reminders.
    
- Campus discovery.
    
- GPA calculator.
    
- Limited AI planning.
    

## Pro Plan

- Everything in Free.
    
- Advanced AI study scheduling.
    
- Intelligent workload optimization.
    
- Adaptive rescheduling.
    
- Enhanced deadline intelligence.
    
- Multiple supported calendar integrations.
    
- Premium analytics.
    
- Higher AI usage allowances.
    
- Advanced automation.
    

## Proposed Pricing

- $4.99 monthly.
    
- $34.99 annually.
    
- Potential seven-day trial.
    

Pricing remains subject to validation.

## Stripe Implementation

- Web checkout.
    
- Customer management.
    
- Recurring subscriptions.
    
- Webhook verification.
    
- Billing portal.
    
- Cancellation.
    
- Payment failure handling.
    
- Refund handling.
    
- Server-side entitlements.
    

## Mobile Payments

- Review Apple billing requirements.
    
- Review Google Play billing requirements.
    
- Implement compliant mobile purchase methods.
    
- Verify transactions server-side.
    
- Synchronize entitlements where permitted.
    
- Avoid duplicate subscriptions.
    

## Subscription Expiration

When Pro ends:

- Keep student assignments.
    
- Keep saved schedules.
    
- Preserve manual tasks.
    
- Continue free basic Canvas synchronization.
    
- Restrict premium automation.
    
- Do not delete student-created academic information.
    

## Acceptance Criteria

- Stripe test purchases work.
    
- Subscription activation is verified.
    
- Cancellation works.
    
- Expiration works.
    
- Webhooks are authenticated.
    
- Pro access cannot be spoofed.
    
- Mobile purchases meet relevant policies.
    
- Basic Canvas syncing remains free.
    
- Existing student information survives expiration.
    

---

# PHASE 8 | SECURITY, QUALITY ASSURANCE AND OPTIMIZATION

**Objective:** Perform comprehensive pre-release hardening.

Security and automated testing must also be implemented continuously throughout earlier phases.

## Security

- Authentication testing.
    
- Supabase RLS validation.
    
- Cross-user isolation.
    
- Canvas SSRF testing.
    
- Credential encryption.
    
- Secret exposure checks.
    
- AI endpoint authorization.
    
- Payment verification.
    
- Account deletion.
    
- Database backup and recovery.
    
- Dependency audits.
    

## Functional Testing

- Student onboarding.
    
- Class schedules.
    
- Assignment management.
    
- Canvas importing.
    
- Automatic synchronization.
    
- Unified calendar.
    
- AI recommendations.
    
- Campus discovery.
    
- Free and Pro entitlements.
    
- Notification preferences.
    

## Cross-Platform Testing

- Chrome.
    
- Safari.
    
- Firefox where supported.
    
- iOS.
    
- Android.
    
- Different screen sizes.
    
- Mobile accessibility.
    
- Network failure scenarios.
    

## Performance

- Database queries.
    
- Calendar rendering.
    
- App startup.
    
- Background worker reliability.
    
- API response times.
    
- University data refreshes.
    
- AI latency.
    
- Operating costs.
    

## Acceptance Criteria

- Critical bugs resolved.
    
- Critical security tests pass.
    
- No known unauthorized student data exposure.
    
- Core workflows pass end-to-end tests.
    
- Performance meets approved targets.
    
- Major accessibility issues resolved.
    
- Production backup and recovery procedures verified.
    
- Costs are within approved operational budgets.
    

---

# PHASE 9 | TEXAS TECH BETA

**Objective:** Validate Campvia with real students before public launch.

## Internal Alpha

Test core workflows using controlled development accounts.

## Closed Beta

Proposed first group:

15–25 Texas Tech students.

Test:

- Onboarding.
    
- Class schedule setup.
    
- Canvas calendar connection.
    
- Assignment tracking.
    
- AI scheduling.
    
- Campus event discovery.
    
- Notifications.
    
- Mobile usability.
    
- Pro purchase flows in appropriate test environments.
    

## Extended Beta

If early results justify expansion, recruit approximately 100–250 testers.

These are planning targets, not guaranteed participant counts.

## Key Measurements

- Onboarding success.
    
- Activation.
    
- Weekly retention.
    
- Calendar reliability.
    
- Assignment accuracy.
    
- AI usefulness.
    
- Reported bugs.
    
- Student satisfaction.
    
- Support volume.
    

## Acceptance Criteria

- Beta feedback collected.
    
- Major bugs prioritized.
    
- Critical issues fixed.
    
- Student data handling verified.
    
- Core flows reliably usable.
    
- Remaining limitations documented.
    
- Release candidate approved.
    

---

# PHASE 10 | PUBLIC LAUNCH

**Objective:** Release Campvia to eligible students after quality, security, and legal readiness requirements are met.

## Website

- Production deployment.
    
- Custom domain.
    
- HTTPS.
    
- Operational monitoring.
    
- Support information.
    
- Privacy Policy.
    
- Terms of Service.
    
- Verified payment integration.
    

## iOS

- Apple Developer setup.
    
- Production Expo build.
    
- TestFlight validation.
    
- App Store metadata.
    
- Privacy disclosures.
    
- Account deletion.
    
- Subscription compliance.
    
- App Review.
    

## Android

- Google Play setup.
    
- Production Expo build.
    
- Closed testing where required.
    
- Data Safety disclosures.
    
- Account deletion.
    
- Subscription compliance.
    
- Store approval.
    

## Marketing

- Landing page.
    
- Official branding.
    
- Social media launch.
    
- Authorized campus promotion.
    
- Referral strategy.
    
- Product demonstrations.
    
- User support.
    

## Launch Blockers

Public launch must not proceed with:

- Critical security vulnerabilities.
    
- Broken account authentication.
    
- Cross-user data leaks.
    
- Insecure Canvas credentials.
    
- Critical incorrect assignment handling.
    
- Broken core persistence.
    
- Major payment vulnerabilities.
    
- Missing legally required policies.
    
- Unresolved critical account deletion problems.
    

## Acceptance Criteria

- Technical release approved.
    
- Security review completed.
    
- Applicable legal requirements reviewed.
    
- Beta readiness conditions met.
    
- Production monitoring configured.
    
- Founder explicitly approves public launch.
    

**No automatic public deployment without approval.**

---

# PHASE 11 | UNIVERSITY EXPANSION

**Objective:** Expand Campvia after establishing reliable adoption at the initial university.

## Potential Expansion Markets

- University of Texas at Austin.
    
- Texas A&M University.
    
- University of North Texas.
    
- University of Texas at Dallas.
    
- University of Houston.
    

These are prospective universities, not confirmed integrations.

## Expansion Tasks

- Research authorized course sources.
    
- Add university providers.
    
- Validate academic terms.
    
- Validate event data sources.
    
- Test local schedules.
    
- Recruit campus testers.
    
- Measure reliability.
    
- Adjust onboarding.
    
- Expand student marketing.
    
- Maintain manual fallback support.
    

## Long-Term Features

- Advanced schedule generation.
    
- Degree planning.
    
- Collaborative projects.
    
- Student organization tools.
    
- More calendar integrations.
    
- Advanced AI productivity features.
    
- Additional campus intelligence.
    
- Approved university partnerships.
    

The Canvas calendar-link-only decision remains in effect.

---

## 4. Cross-Phase Engineering Requirements

These responsibilities apply across all phases.

### Code Quality

- Strict TypeScript.
    
- Maintainable architecture.
    
- Reusable validation.
    
- Documented interfaces.
    
- Consistent error handling.
    
- Clear naming.
    
- No unnecessary dependencies.
    

### Security

- Least-privilege access.
    
- Secure authentication.
    
- RLS protection.
    
- Secret management.
    
- Backend authorization.
    
- Input validation.
    
- Data ownership checks.
    

### Testing

- Unit tests.
    
- Integration tests.
    
- Relevant end-to-end tests.
    
- Regression testing.
    
- Cross-platform checks.
    
- Honest reporting of test results.
    

### Documentation

- Update `PROJECT_STATE.md`.
    
- Update relevant Obsidian notes.
    
- Maintain technical decisions.
    
- Record unfinished work.
    
- Track known bugs.
    
- Use Graphify appropriately.
    

### Version Control

- Preserve Git history.
    
- Make focused changes.
    
- Review changes before commits.
    
- Do not push without authorization.
    
- Do not commit secrets.
    
- Never hide destructive changes.
    

---

## 5. Claude Code Development Workflow

Claude must follow a consistent process during each authorized phase.

### Before Coding

1. Read `CLAUDE.md`.
    
2. Read `PROJECT_STATE.md`.
    
3. Review relevant Obsidian notes.
    
4. Inspect the current repository.
    
5. Review Graphify where useful.
    
6. Identify the authorized scope.
    
7. Identify dependencies and risks.
    
8. Create a clear implementation plan.
    

### During Coding

1. Implement approved changes.
    
2. Preserve existing functionality.
    
3. Follow the established stack.
    
4. Write real application logic.
    
5. Add relevant tests.
    
6. Run available validation.
    
7. Investigate errors.
    
8. Avoid unapproved scope expansion.
    

### After Coding

1. Run relevant tests.
    
2. Record results honestly.
    
3. Update `PROJECT_STATE.md`.
    
4. Update relevant documentation.
    
5. Record unresolved problems.
    
6. Summarize files changed.
    
7. Explain remaining work.
    
8. Request approval before restricted actions.
    

---

## 6. Definition of Done

A feature is complete only when:

- Required functionality exists.
    
- UI controls are functional.
    
- Data persists correctly.
    
- Authorization is enforced.
    
- Relevant edge cases are handled.
    
- Tests have been executed.
    
- Known failures are disclosed.
    
- Documentation reflects the implementation.
    
- No critical regression is introduced.
    
- Acceptance criteria are satisfied.
    

A passing build alone does not establish feature completion.

A mocked demonstration alone does not establish integration completion.

A successful Studio, emulator, or local test must not be represented as a successful production test.

---

## 7. Phase Completion Reporting

For every phase, Claude should provide:

### Phase Summary

- Phase name.
    
- Objectives.
    
- Features implemented.
    
- Files added or modified.
    
- Relevant architectural changes.
    

### Verification

- Tests performed.
    
- Tests passed.
    
- Tests failed.
    
- Tests blocked.
    
- Security checks performed.
    

### Outstanding Work

- Known bugs.
    
- Unverified behavior.
    
- Technical debt.
    
- External setup requirements.
    
- Deferred features.
    

### Final Status

Use one of:

- **NOT STARTED**
    
- **IN PROGRESS**
    
- **IMPLEMENTED — VERIFICATION PENDING**
    
- **BLOCKED**
    
- **COMPLETE — VERIFIED**
    

Never mark a phase complete when required tests or external setup remain blocked.

---

## 8. Development Priorities

When decisions conflict, prioritize:

1. Student privacy and security.
    
2. Data correctness and persistence.
    
3. Working core academic planning.
    
4. Reliability and usability.
    
5. Cross-platform consistency.
    
6. Canvas integration reliability.
    
7. AI planning usefulness.
    
8. Monetization.
    
9. Additional features.
    
10. Visual enhancements that do not address usability problems.
    

This does not mean design is unimportant.

Campvia should look professional from the beginning, but visual polish must not hide broken functionality.

---

## 9. Current Status

### Planning Completed

- Product name selected.
    
- Product vision documented.
    
- Master feature specification updated.
    
- Technical architecture planned.
    
- Technology stack selected.
    
- Development environment initially configured.
    
- Private GitHub repository created.
    
- Obsidian vault established.
    
- Graphify installed.
    
- Claude instructions prepared.
    
- Canvas calendar-link-only policy approved.
    
- Free basic Canvas synchronization approved.
    
- Beta and launch plans documented.
    

### Pre-Development Tasks Remaining

- Reconcile remaining documentation.
    
- Verify all Obsidian links and files.
    
- Review root `CLAUDE.md`.
    
- Review root `PROJECT_STATE.md`.
    
- Verify Graphify integration.
    
- Commit and push updated documentation.
    
- Authorize Phase 0 development.
    

### Application Development

**No application development phase has started.**

All application implementation phases remain pending until authorized.

---

## 10. Final Approved Product Rules

|Requirement|Final Decision|
|---|---|
|Product name|Campvia|
|Website|Next.js|
|Mobile|React Native + Expo|
|Database|Supabase|
|Authentication|Clerk|
|Web payments|Stripe|
|Initial university|Texas Tech|
|Canvas method|iCalendar feed URLs only|
|Canvas API|Not permitted|
|Canvas OAuth|Not permitted|
|Canvas account login|Not permitted|
|One basic Canvas feed|FREE|
|Periodic basic Canvas syncing|FREE|
|Manual assignments|FREE|
|Basic class scheduling|FREE|
|Campus discovery|FREE|
|Limited AI planning|FREE|
|Advanced AI scheduling|Campvia Pro|
|Intelligent automation|Campvia Pro|
|Proposed monthly price|$4.99|
|Proposed annual price|$34.99|
|Development assistant|Claude Code|
|Documentation|Obsidian|
|Code intelligence|Graphify|

Final prices, AI usage limits, and synchronization schedules require testing and approval.

---

# Development Mission

**Build Campvia carefully, verify what works, and make it genuinely useful for students.**

Every phase should move Campvia closer to becoming a secure, polished, dependable college life platform.

**Campvia**

_Your college life, figured out._

**Current Status:** Pre-development  
**Next Milestone:** Documentation reconciliation, GitHub verification, and authorization of Phase 0.