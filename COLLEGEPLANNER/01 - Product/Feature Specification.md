# Campvia | Master Feature Specification

**Status:** Pre-development  
**Product:** Campvia  
**Tagline:** Your college life, figured out.  
**Version:** 1.1  
**Last Updated:** October 19, 2026  
**Initial University:** Texas Tech University

**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Technical Architecture]] | [[Development Roadmap]] | [[Competitor Analysis]] | [[Canvas Integration Research]]

---

## 1. Product Overview

Campvia is an AI-powered college life management platform designed to help university students organize their academics, class schedules, assignments, work, campus activities, and personal responsibilities.

Rather than requiring students to use several disconnected applications, Campvia will provide one unified experience across web, iOS, and Android.

### Primary Objectives

- Simplify academic organization.
    
- Automatically import supported Canvas calendar assignments.
    
- Make university class scheduling easier.
    
- Use AI to help students manage their time.
    
- Surface verified campus events and local news.
    
- Support personal tasks, jobs, and projects.
    
- Provide a useful free experience.
    
- Generate sustainable revenue through valuable premium automation.
    

Campvia must feel like a complete, reliable productivity platform rather than a basic homework tracker.

---

## 2. Student Onboarding and Accounts

### Authentication

Campvia will use Clerk for authentication.

Supported methods:

- Google sign-in.
    
- Apple sign-in.
    
- Email authentication.
    
- Secure session management.
    
- Account recovery.
    
- Sign-out and session termination.
    

### University Onboarding

Students must be able to:

- Search for their university.
    
- Select their campus.
    
- Choose their academic term.
    
- Enter an optional major.
    
- Enter an optional graduation year.
    
- Configure time zone preferences.
    
- Select reminder preferences.
    
- Choose light or dark mode.
    
- Add their first course.
    
- Optionally connect Canvas.
    

Students attending universities without automated course data must still be able to use manual scheduling.

### Account Management

- Edit profile.
    
- Change university.
    
- Update preferences.
    
- Manage connected calendars.
    
- Manage subscription.
    
- Export supported personal information.
    
- Delete account.
    
- Disconnect integrations.
    

**Priority:** Launch

---

## 3. University Course Search and Schedule Builder

Campvia will provide an original course schedule builder inspired by the convenience of Coursicle.

### Course Search

Students should be able to search by:

- Course code.
    
- Course name.
    
- Department.
    
- Instructor, when available.
    
- Academic term.
    

Example searches:

- MATH 1451
    
- CHEM 1307
    
- ENGR 1330
    
- ENGL 1301
    

### Course Information

Display verified available information including:

- Course name.
    
- Course code.
    
- Credit hours.
    
- Section identifier.
    
- CRN.
    
- Instructor.
    
- Meeting days.
    
- Meeting times.
    
- Classroom location.
    
- Instruction format.
    
- Academic term.
    

Distinguish courses in the general catalog from actual sections offered during a particular semester.

### Schedule Builder

- Interactive weekly timetable.
    
- Color-coded classes.
    
- Multiple meeting patterns.
    
- Labs and discussions.
    
- Online and hybrid classes.
    
- Asynchronous courses.
    
- Schedule conflict detection.
    
- Course editing.
    
- Section removal and replacement.
    
- Manual course creation.
    
- Semester-based schedules.
    
- Clear source freshness indicators.
    

### Advanced Scheduling Features

Future functionality may include:

- Automatic schedule combination generation.
    
- No-Friday-class preference.
    
- Preferred start times.
    
- Preferred free days.
    
- Minimum gaps between classes.
    
- Schedule optimization.
    
- Walking-time suggestions.
    
- Seat availability alerts where authorized, reliable data exists.
    

### Data Requirements

University information must come from permitted and verified sources.

Do not fabricate course sections, instructors, classrooms, or seat availability.

If official data is unavailable, Campvia must provide manual entry.

**Monetization:** Basic course search and scheduling are FREE.

**Priority:** Basic functionality at launch. Advanced optimization may follow.

---

## 4. Canvas Calendar Integration

### Permanent Integration Decision

**Campvia will exclusively use student-provided Canvas iCalendar feed URLs.**

The following are not part of Campvia:

- Canvas API integration.
    
- Canvas OAuth authentication.
    
- Canvas account login.
    
- Institutional Canvas developer-key integration.
    
- Collection of Canvas passwords.
    
- Alternative account-level Canvas integrations.
    

This decision applies to both current and future development unless explicitly changed by the product owner.

### Connection Process

1. Student opens Campvia.
    
2. Student navigates to Settings → Integrations.
    
3. Student selects Canvas Calendar.
    
4. Campvia explains how to find the Canvas calendar feed.
    
5. Student copies the personal calendar URL.
    
6. Student pastes the URL into Campvia.
    
7. Backend validates the URL.
    
8. Campvia securely retrieves the calendar.
    
9. Supported events are imported.
    
10. The student reviews the imported information.
    
11. Campvia begins periodic synchronization.
    

### Supported Features

- Import dated assignments.
    
- Import supported calendar events.
    
- Import available assignment titles.
    
- Import available descriptions.
    
- Import due dates.
    
- Import supported course calendar events.
    
- Detect changed deadlines.
    
- Prevent duplicate records.
    
- Organize assignments by course where possible.
    
- Preserve student-added information.
    
- Display synchronization status.
    
- Allow disconnection.
    
- Allow link replacement if the feed URL changes.
    

### Known Canvas Limitations

Canvas calendar feeds do not reliably provide:

- Assignment submission status.
    
- Grades.
    
- Gradebook information.
    
- Complete assignment instructions.
    
- Submitted files.
    
- All undated assignments.
    
- Full course enrollment data.
    

Canvas also documents limits on feed contents and date ranges.

Campvia must never claim to support unavailable information.

### Local Completion Tracking

Students can mark imported assignments as:

- Not Started.
    
- In Progress.
    
- Completed.
    
- Skipped.
    

These are Campvia statuses, not verified Canvas submission statuses.

### Synchronization

The system should:

- Refresh connected feeds periodically.
    
- Detect new entries.
    
- Detect updated due dates.
    
- Handle canceled calendar events appropriately.
    
- Avoid duplicate entries.
    
- Preserve student notes and local progress.
    
- Handle connection failures.
    
- Retry safely.
    
- Display the last successful refresh.
    
- Protect existing records from accidental deletion.
    

### Security

Canvas feed URLs are sensitive credentials.

Requirements:

- HTTPS-only retrieval.
    
- Secure server-side fetching.
    
- Strong URL validation.
    
- SSRF protection.
    
- Safe redirect handling.
    
- Encrypted credential storage.
    
- Strict user authorization.
    
- Rate limiting.
    
- Connection deletion controls.
    
- No secret URLs in logs.
    

### Final Monetization Decision

**Basic Canvas calendar synchronization is FREE.**

Campvia Free includes:

- One Canvas iCalendar feed connection.
    
- Supported assignment importing.
    
- Basic calendar event importing.
    
- Periodic automatic synchronization.
    
- Local assignment completion tracking.
    
- Basic deadline reminders.
    

Pro may include advanced planning and notification features using imported information, but students must not need Pro to import basic Canvas assignments.

**Priority:** Launch

---

## 5. Assignment and Task Management

### Academic Assignments

Students can manage:

- Homework.
    
- Exams.
    
- Quizzes.
    
- Projects.
    
- Lab assignments.
    
- Readings.
    
- Presentations.
    
- Custom academic responsibilities.
    

### Assignment Features

- Create assignments.
    
- Edit assignments.
    
- Delete assignments.
    
- Set due dates.
    
- Set priorities.
    
- Estimate completion time.
    
- Add descriptions.
    
- Create subtasks.
    
- Track progress.
    
- Mark complete.
    
- Undo completion.
    
- Filter and search.
    
- Attach assignments to courses.
    

### Personal Responsibilities

Campvia should support:

- Work shifts.
    
- Personal appointments.
    
- Recurring tasks.
    
- Side projects.
    
- Errands.
    
- Goals.
    
- Custom reminders.
    

### Task Organization

Students should be able to view:

- Due today.
    
- Due tomorrow.
    
- Upcoming this week.
    
- Overdue.
    
- Completed.
    
- Grouped by course.
    
- Grouped by priority.
    

**Monetization:** Unlimited manual tasks and assignments are FREE.

**Priority:** Launch

---

## 6. Unified Calendar and Planner

Campvia will combine academic and personal scheduling into one system.

### Calendar Views

- Daily view.
    
- Weekly view.
    
- Monthly view.
    
- Agenda view.
    

### Calendar Content

- Class meetings.
    
- Assignment deadlines.
    
- Exams.
    
- Study sessions.
    
- Work shifts.
    
- Personal events.
    
- Campus events.
    
- Connected calendar events where supported.
    

### Core Interactions

- Create events.
    
- Edit events.
    
- Delete events.
    
- Reschedule flexible activities.
    
- Color-code categories.
    
- Filter events.
    
- Create recurring events.
    
- Navigate between academic terms.
    
- Identify scheduling conflicts.
    

### Calendar Intelligence

Campvia should distinguish between:

**Fixed commitments**

Classes, work shifts, appointments, and other events that should not be moved automatically.

**Flexible commitments**

Study sessions, personal tasks, and other activities that can be rescheduled with student approval.

### Important Rules

- Respect time zones.
    
- Handle recurrence correctly.
    
- Never silently change fixed class times.
    
- Preserve imported source information.
    
- Require confirmation for major scheduling changes.
    

**Monetization:** Core calendar functionality is FREE.

**Priority:** Launch

---

## 7. Campvia AI Assistant

Campvia AI is the product's intelligent scheduling and productivity assistant.

The AI used inside Campvia is separate from Claude Code, which is used to develop the application.

### Core AI Features

- Daily schedule generation.
    
- Weekly study planning.
    
- Assignment prioritization.
    
- Study-time recommendations.
    
- Project breakdowns.
    
- Scheduling conflict detection.
    
- Workload analysis.
    
- Available-time discovery.
    
- Productivity recommendations.
    
- Conversational planning assistance.
    

### Example Commands

- "Plan my week."
    
- "What's due tomorrow?"
    
- "Find two hours for calculus."
    
- "Help me finish my assignments."
    
- "Organize my schedule around work."
    
- "What should I prioritize today?"
    
- "Make a study plan for my upcoming exams."
    
- "Find time to work on my project."
    

### Free AI Experience

Free students receive:

- Limited AI planning requests.
    
- Basic assignment prioritization.
    
- Simple daily planning suggestions.
    

Final monthly usage limits must be established after cost testing.

### Campvia Pro AI

Premium functionality may include:

- Advanced weekly planning.
    
- Personalized study-plan generation.
    
- Automatic workload optimization.
    
- Adaptive scheduling recommendations.
    
- Intelligent rescheduling.
    
- Exam preparation scheduling.
    
- Advanced project breakdowns.
    
- Enhanced time management.
    
- Higher AI usage limits.
    

### AI Reliability

Campvia AI must:

- Use authorized student information.
    
- Respect class and work schedules.
    
- Never fabricate assignments.
    
- Never invent due dates.
    
- Never claim Canvas submission status.
    
- Distinguish verified facts from recommendations.
    
- Validate structured responses.
    
- Request confirmation before changing important calendar entries.
    
- Handle missing data appropriately.
    
- Resist instructions embedded in imported content.
    

### AI Cost Controls

- Backend usage enforcement.
    
- Per-user allowances.
    
- Token tracking.
    
- Spending limits.
    
- Appropriate model selection.
    
- Request timeouts.
    
- Abuse prevention.
    
- Cost monitoring.
    

Do not promise unlimited AI usage until it is economically sustainable.

**Monetization:** Limited Free AI, advanced Campvia Pro AI.

**Priority:** Basic AI at launch, advanced capabilities developed progressively.

---

## 8. Campus Discovery and Local Intelligence

Campvia should help students discover opportunities and activities around their universities.

### Campus Events

Potential categories:

- Student organization meetings.
    
- Career fairs.
    
- Workshops.
    
- Sporting events.
    
- Concerts.
    
- Campus activities.
    
- Academic events.
    
- Networking opportunities.
    
- Free-food events where verified.
    

### Event Features

- Event listings.
    
- Event details.
    
- Category filtering.
    
- Search.
    
- Saved events.
    
- Calendar integration.
    
- Event reminders.
    
- Original source links.
    

### Campus News

Potential sources:

- University announcements.
    
- Student newspapers.
    
- Athletics news.
    
- Academic notices.
    
- Local reporting relevant to students.
    

### AI Campus Intelligence

AI may:

- Summarize verified articles.
    
- Categorize events.
    
- Personalize recommendations.
    
- Prepare campus briefings.
    
- Identify relevant opportunities.
    

AI must not invent university events or announcements.

### Data Requirements

- Use authorized data sources.
    
- Preserve attribution.
    
- Verify dates and locations.
    
- Track freshness.
    
- Remove or update outdated information.
    
- Identify sponsored content.
    
- Distinguish local events from university-sponsored events.
    

### Initial University

Texas Tech University.

The platform must support additional university-specific data providers later.

**Monetization:** Core campus discovery is FREE.

**Priority:** Basic functionality at launch, expanded coverage later.

---

## 9. Academic Performance Tools

### Initial Features

- GPA calculator.
    
- Weighted grade calculator.
    
- Semester GPA projection.
    
- Grade entry.
    
- Credit-hour tracking.
    
- Academic goals.
    

### Future Features

- Degree progress tracking.
    
- Graduation planning.
    
- Prerequisite visualization.
    
- Course planning.
    
- Academic performance analytics.
    

Grades may require manual entry.

Canvas calendar links do not provide gradebook access.

**Monetization:** Basic academic calculators are FREE.

**Priority:** Basic features at launch.

---

## 10. Work and Project Organizer

Campvia should support responsibilities beyond academics.

### Work Scheduling

- Add work shifts.
    
- Set recurring shifts.
    
- Track work availability.
    
- Detect academic conflicts.
    
- Include work commitments in AI planning.
    

### Personal Projects

- Create projects.
    
- Add project tasks.
    
- Set milestones.
    
- Track deadlines.
    
- Organize subtasks.
    
- Monitor completion.
    
- Add notes.
    

### Future Collaboration

Potential functionality:

- Shared group projects.
    
- Collaborative task boards.
    
- Group deadlines.
    
- Team schedules.
    
- Student organization planning.
    

Collaboration features require appropriate access controls before release.

**Monetization:** Basic work and project organization is FREE. Advanced automation and analytics may be Pro.

---

## 11. Campvia Free and Campvia Pro

### Official Monetization Policy

**Campvia Free must be useful enough for students to manage their academic lives without paying.**

Campvia Pro should sell advanced automation and intelligent productivity improvements, not basic access to student-created information.

### Campvia Free

Included:

- User accounts.
    
- University onboarding.
    
- Course search at supported schools.
    
- Class schedule builder.
    
- Unlimited manual assignments.
    
- Personal tasks.
    
- Basic project organization.
    
- Calendar views.
    
- One Canvas iCalendar connection.
    
- Basic assignment importing.
    
- Periodic Canvas automatic syncing.
    
- Basic reminders.
    
- Campus events and news.
    
- GPA calculator.
    
- Limited AI planning.
    

### Campvia Pro

Includes everything in Free, plus:

- Advanced AI study scheduling.
    
- Intelligent workload optimization.
    
- Adaptive rescheduling suggestions.
    
- Advanced deadline intelligence.
    
- Enhanced notifications.
    
- Multiple supported calendar connections.
    
- Premium productivity analytics.
    
- Advanced planning automation.
    
- Higher AI usage allowances.
    
- Additional premium personalization.
    

### Proposed Pricing

**Monthly:** $4.99

**Annual:** $34.99

**Trial:** Potential seven-day Pro trial.

Final prices, trial terms, and AI usage limits require validation.

### Premium Restrictions

- Never delete existing personal data when Pro expires.
    
- Never prevent free students from editing their own assignments.
    
- Never require payment for basic Canvas calendar importing.
    
- Never advertise unfinished Pro features.
    
- Never grant premium access based only on frontend state.
    

### Website Payments

Use Stripe for:

- Checkout.
    
- Recurring billing.
    
- Subscription management.
    
- Cancellations.
    
- Verified payment webhooks.
    

### Mobile Payments

Follow applicable Apple App Store and Google Play rules for digital subscriptions.

Use a shared backend entitlement system so valid subscriptions are recognized appropriately across platforms.

**Priority:** Launch

---

## 12. Website and Mobile Applications

### Website

Technology:

- Next.js.
    
- React.
    
- TypeScript.
    
- Tailwind CSS.
    
- shadcn/ui.
    
- Vercel.
    

Requirements:

- Responsive layouts.
    
- Desktop navigation.
    
- Mobile browser support.
    
- Accessible interactions.
    
- Fast loading.
    
- Secure authentication.
    
- Subscription management.
    

### Mobile Applications

Technology:

- React Native.
    
- Expo.
    
- TypeScript.
    
- Expo EAS.
    

Requirements:

- iOS support.
    
- Android support.
    
- Native-feeling navigation.
    
- Touch-friendly calendar.
    
- Push notifications.
    
- Secure authentication.
    
- Platform-appropriate storage.
    
- Cross-device synchronization.
    

Expo Go may be used during early development where compatible.

Production-level native features require appropriate development and release builds.

### Shared Code

Use a Turborepo monorepo with pnpm.

Share appropriate:

- TypeScript models.
    
- Validation schemas.
    
- Business logic.
    
- Database types.
    
- Subscription rules.
    
- University provider interfaces.
    
- AI request contracts.
    

Web and mobile may have separate UI implementations.

---

## 13. Authentication and Database

### Authentication

Clerk will manage identity across web and mobile.

Support:

- Google.
    
- Apple.
    
- Email.
    
- Session management.
    
- Account recovery.
    
- Account deletion.
    

### Database

Supabase PostgreSQL will store:

- User profiles.
    
- University information.
    
- Academic terms.
    
- Courses and sections.
    
- Student schedules.
    
- Assignments.
    
- Calendar records.
    
- Canvas connections.
    
- Personal tasks.
    
- Campus events.
    
- News.
    
- Subscription entitlements.
    
- AI usage information.
    

### Security Requirements

- Supabase Row Level Security.
    
- Backend authorization checks.
    
- Secure identity mapping.
    
- Protected credentials.
    
- Input validation.
    
- Secure storage.
    
- Rate limiting.
    
- Reliable backups.
    
- Database migrations.
    

Student-owned records must never be accessible to unauthorized users.

---

## 14. Background Synchronization

Campvia will require scheduled background services.

Responsibilities include:

- Canvas feed synchronization.
    
- University course data refreshes.
    
- Campus event updates.
    
- News ingestion.
    
- Reminder processing.
    
- Subscription reconciliation.
    
- Failed-job retries.
    

### Requirements

- Durable job processing.
    
- Safe retries.
    
- Idempotency.
    
- Rate limiting.
    
- Error monitoring.
    
- Request timeouts.
    
- Cost tracking.
    
- Source freshness tracking.
    

Do not use expensive AI calls for routine deterministic operations such as iCalendar parsing.

---

## 15. Notifications

Campvia should support:

- Assignment reminders.
    
- Upcoming exams.
    
- Class reminders.
    
- Study session reminders.
    
- Deadline-change notifications.
    
- Saved event reminders.
    
- Important account and billing notices.
    

### Student Controls

- Enable or disable notification categories.
    
- Customize reminder timing.
    
- Set quiet hours.
    
- Manage push permissions.
    
- Prevent duplicate notifications.
    

Campvia Pro may include enhanced notification intelligence.

Basic assignment reminders remain free.

---

## 16. Design and User Experience

Campvia should feel:

- Modern.
    
- Clean.
    
- Premium.
    
- Friendly.
    
- Recognizable.
    
- Fast.
    
- Accessible.
    

### Proposed Design Direction

- Electric indigo primary color.
    
- Mint accent.
    
- Light and dark themes.
    
- Modern typography.
    
- Rounded components.
    
- Subtle animations.
    
- Consistent spacing.
    
- Responsive layouts.
    

The final visual identity remains subject to approval.

### Primary Desktop Navigation

- Home.
    
- Planner.
    
- Classes.
    
- Assignments.
    
- Campus.
    
- Campvia AI.
    
- Work & Projects.
    

### Primary Mobile Navigation

- Home.
    
- Planner.
    
- Campus.
    
- AI.
    
- Profile.
    

### Interface Requirements

- Working navigation.
    
- Functional controls.
    
- Loading states.
    
- Error states.
    
- Empty states.
    
- Accessible contrast.
    
- Screen reader support.
    
- Mobile responsiveness.
    
- Reduced-motion support.
    

Never present decorative or nonfunctional controls as completed functionality.

---

## 17. Privacy, Security, and Reliability

Campvia will handle private student information and must follow secure development practices.

### Core Requirements

- Secure authentication.
    
- Enforced user authorization.
    
- Protection against cross-user access.
    
- Encrypted Canvas feed credentials.
    
- SSRF protection.
    
- Secret management.
    
- Payment verification.
    
- Backend AI usage limits.
    
- Input validation.
    
- Secure error handling.
    
- Incident monitoring.
    
- Account deletion.
    
- Data export.
    
- Documented retention policies.
    

### Privacy Principles

- Collect only necessary information.
    
- Explain how information is processed.
    
- Protect private academic information.
    
- Avoid unnecessary collection of personal data.
    
- Do not sell sensitive student information.
    
- Review relevant privacy laws and app-store requirements.
    

### University Data

Use permitted, verified sources and appropriate attribution.

Do not falsely claim that Campvia is officially affiliated with a university.

---

## 18. Testing and Quality Assurance

Major development phases must include relevant testing.

### Required Testing Areas

- Authentication.
    
- Supabase authorization.
    
- Course scheduling.
    
- Assignment management.
    
- Canvas importing.
    
- Calendar synchronization.
    
- AI planning.
    
- Subscriptions.
    
- Notification handling.
    
- Mobile navigation.
    
- Responsive interfaces.
    
- Security.
    
- Accessibility.
    
- Background jobs.
    

### Testing Principles

- Verify real functionality.
    
- Do not fabricate results.
    
- Do not disable tests to hide failures.
    
- Report incomplete verification.
    
- Fix critical security defects before launch.
    
- Preserve existing functionality.
    

A feature is not completed merely because its interface exists.

---

## 19. Initial Launch Requirements

The first public release should allow a student to:

1. Create a Campvia account.
    
2. Select their university.
    
3. Choose an academic term.
    
4. Search supported university courses or add classes manually.
    
5. Build a weekly class schedule.
    
6. Add and manage assignments.
    
7. Connect one Canvas iCalendar feed for free.
    
8. Automatically synchronize supported dated assignments.
    
9. Manage personal tasks and work shifts.
    
10. View one unified calendar.
    
11. Receive basic deadline reminders.
    
12. Use limited free AI planning.
    
13. Upgrade to Campvia Pro.
    
14. Use verified premium features.
    
15. Browse supported campus events.
    
16. Access their information on supported platforms.
    
17. Manage or delete their account.
    

No feature may be described as launched without verified functionality.

---

## 20. Future Expansion

Potential post-launch features include:

- Additional universities.
    
- Advanced class schedule generation.
    
- More supported calendar providers.
    
- Collaborative group projects.
    
- Degree planning.
    
- Advanced academic analytics.
    
- Student organization tools.
    
- Campus partnerships.
    
- Additional AI planning capabilities.
    
- Premium automation improvements.
    

### Permanent Scope Exclusion

Future expansion does not include Canvas API, Canvas OAuth, or Canvas account-login integration.

Canvas will remain calendar-feed-link-only unless the product owner explicitly changes this requirement.

---

## 21. Development Operating Rules

Claude Code will serve as Campvia's primary development assistant.

Claude must:

1. Read relevant Obsidian documentation.
    
2. Inspect the existing repository.
    
3. Follow the approved technology stack.
    
4. Respect the Canvas calendar-link-only decision.
    
5. Implement basic Canvas synchronization as a free feature.
    
6. Reserve advanced planning and automation for Pro.
    
7. Protect existing files.
    
8. Keep web and mobile data consistent.
    
9. Use Graphify when appropriate.
    
10. Implement functional features rather than fake demonstrations.
    
11. Run relevant tests.
    
12. Document incomplete work.
    
13. Update `PROJECT_STATE.md`.
    
14. Update Obsidian documentation after major changes.
    
15. Preserve Git history.
    
16. Require approval before production deployments or destructive actions.
    

Claude must not treat older conflicting notes as overriding this specification's approved Canvas and monetization policies.

---

## 22. Current Project Status

**Development Phase:** Pre-development.

**Completed:**

- Product vision documented.
    
- Master feature requirements defined.
    
- Technical architecture planned.
    
- Development roadmap created.
    
- Design system drafted.
    
- User experience documented.
    
- University research started.
    
- Competitor research documented.
    
- Canvas integration policy finalized.
    
- Free and Pro monetization decision approved.
    
- Beta and launch planning documented.
    

**Not Yet Implemented:**

- Website.
    
- Mobile application.
    
- Database.
    
- Authentication.
    
- Canvas importing.
    
- Course scheduling.
    
- AI planning.
    
- Subscriptions.
    
- Campus discovery.
    

Documentation does not establish implementation completion.

---

## 23. Final Product Principles

1. Make college life easier.
    
2. Keep essential planning features free.
    
3. Monetize genuinely valuable automation.
    
4. Build accurate university integrations.
    
5. Never fabricate assignments, courses, or events.
    
6. Make AI useful rather than gimmicky.
    
7. Respect student privacy.
    
8. Build a polished cross-platform experience.
    
9. Verify features before declaring them finished.
    
10. Preserve long-term student trust.
    

---

## 24. Final Approved Decisions

|Decision|Approved Direction|
|---|---|
|Product name|Campvia|
|Development folder|college planner|
|Website|Next.js|
|Hosting|Vercel|
|Mobile|React Native + Expo|
|Database|Supabase|
|Authentication|Clerk|
|Social login|Google and Apple|
|Web payments|Stripe|
|AI developer|Claude Code|
|Documentation|Obsidian|
|Code intelligence|Graphify|
|Initial university|Texas Tech|
|Canvas method|iCalendar feed links only|
|Basic Canvas sync|FREE|
|Advanced AI planning|Campvia Pro|
|Advanced automation|Campvia Pro|
|Proposed Pro monthly price|$4.99|
|Proposed Pro annual price|$34.99|

Pricing, final AI usage allowances, sync cadence, and infrastructure choices remain subject to validation.

**Approved product direction:** Campvia combines accessible academic planning with premium intelligent automation.

---

# Campvia

_Your college life, figured out._

**Current Status: Pre-development.**

**Next Milestone: Complete documentation reconciliation and authorize Phase 0 development.**