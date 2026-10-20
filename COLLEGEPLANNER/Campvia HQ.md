# 🎓 CAMPVIA HQ

**Your college life, figured out.**

> Campvia is an AI-powered college life platform that brings academics, class schedules, assignments, work, campus events, and personal organization together in one intelligent application.

**Project Status:** Pre-development  
**Initial University:** Texas Tech University  
**Platforms:** Web, iOS, Android  
**Last Updated:** October 19, 2026

---

## 🚀 1. Project Overview

Campvia is designed to become the central application students use throughout their college experience.

Instead of constantly switching between Canvas, Coursicle, Google Calendar, university websites, and other productivity applications, students will have one connected platform for managing their responsibilities.

### Our Mission

Make college life easier to manage, easier to navigate, and easier to enjoy.

### Core Value Proposition

Campvia helps students answer three questions:

1. What do I need to do?
    
2. When do I have time to do it?
    
3. What's happening around my campus?
    

### Our Competitive Advantage

Campvia combines:

- University course scheduling
    
- Assignment management
    
- Canvas calendar importing
    
- Intelligent AI planning
    
- Personal and work organization
    
- Campus events and news
    
- Cross-platform synchronization
    

Our differentiation comes from making these experiences work together, not simply offering more features than competitors.

---

## 💻 2. Technology Stack

|Component|Technology|
|---|---|
|Website|Next.js + TypeScript|
|Website Hosting|Vercel|
|Mobile App|React Native + Expo|
|Mobile Builds|Expo EAS|
|Monorepo|Turborepo + pnpm|
|Database|Supabase PostgreSQL|
|Authentication|Clerk|
|Social Login|Google + Apple|
|Web Payments|Stripe|
|Mobile Payments|Platform-compliant billing|
|AI|Provider-agnostic AI API|
|Web Styling|Tailwind CSS + shadcn/ui|
|Mobile Styling|NativeWind|
|Documentation|Obsidian|
|AI Developer|Claude Code|
|Code Intelligence|Graphify|
|Version Control|Git + GitHub|

The website and mobile apps must share the same user accounts, academic information, subscription entitlements, and backend services.

Technical selections must be validated for compatibility during implementation.

---

## 🧠 3. Core Product Features

### 📚 Academic Planner

- Assignment tracking
    
- Exams and quizzes
    
- Academic deadlines
    
- Homework management
    
- Priority levels
    
- Recurring responsibilities
    
- Course organization
    
- Assignment completion tracking
    
- GPA calculations
    
- Study sessions
    

### 🗓️ Course Schedule Builder

Inspired by Coursicle's convenience, with an original Campvia experience.

Students can:

- Search by university course code
    
- Search by course name
    
- Select academic terms
    
- View verified available sections
    
- Compare instructors and meeting times
    
- Select specific sections
    
- Build visual weekly schedules
    
- Detect schedule conflicts
    
- Add classes manually
    

Advanced scheduling optimization may be added after the basic system is reliable.

### 🔗 Canvas Calendar Integration

**Permanent Integration Method: Student-provided Canvas iCalendar feed URLs only.**

Students will paste their personal Canvas calendar link into Campvia.

Campvia will:

- Securely validate the URL
    
- Import supported dated assignments
    
- Import supported calendar events
    
- Periodically refresh the feed
    
- Detect changed deadlines
    
- Prevent duplicate entries
    
- Preserve personal task progress
    
- Display synchronization status
    
- Allow disconnection
    

#### Important Limitations

Canvas calendar feeds do not reliably provide:

- Grades
    
- Assignment submission status
    
- Complete assignment instructions
    
- Gradebook information
    
- All undated assignments
    

Campvia must never advertise unavailable information as supported.

#### Permanent Canvas Rules

- No Canvas API integration
    
- No Canvas OAuth
    
- No Canvas account login
    
- No institutional developer-key integration
    
- No Canvas passwords or account credentials
    
- No future alternative Canvas login integration planned
    

**Basic Canvas importing and periodic automatic syncing are FREE.**

### ✨ Campvia AI

The AI assistant will help students:

- Plan their days
    
- Generate weekly study schedules
    
- Prioritize assignments
    
- Find available study periods
    
- Identify workload conflicts
    
- Break projects into smaller tasks
    
- Organize commitments around classes and work
    
- Suggest schedule adjustments
    

AI must use authorized student information and must not invent assignments, deadlines, or campus events.

Students must approve significant calendar changes before they are saved.

### 📍 Campus Discovery

Students will be able to explore:

- University events
    
- Student organizations
    
- Career fairs
    
- Workshops
    
- Sports
    
- Campus announcements
    
- Local entertainment
    
- Community activities
    
- Verified local news
    

Initial university: Texas Tech University.

Expand to other universities only after validating their data sources and integration permissions.

### 💼 Work and Personal Organization

- Work shifts
    
- Personal tasks
    
- Recurring responsibilities
    
- Projects
    
- Milestones
    
- Personal calendars
    
- Goals
    
- Reminders
    
- Scheduling conflict detection
    

Campvia is designed for the entire college experience, not just homework.

---

## 💰 4. Monetization

### Official Monetization Strategy

**Keep essential college planning FREE. Charge for advanced intelligence and automation.**

Basic Canvas synchronization is not locked behind Campvia Pro.

### 🆓 Campvia Free

**Price: $0 forever**

Included features:

- University onboarding
    
- Course and section search at supported universities
    
- Class schedule builder
    
- Unlimited manual assignments and tasks
    
- Basic work and project organization
    
- Daily, weekly, and monthly calendar
    
- One Canvas iCalendar feed connection
    
- Basic Canvas assignment importing
    
- Periodic automatic Canvas synchronization
    
- Local assignment completion tracking
    
- Basic assignment reminders
    
- Campus events and news
    
- GPA calculator
    
- Limited AI planning
    

Students must be able to organize their academic lives without purchasing a subscription.

### 💎 Campvia Pro

**Proposed Monthly Price: $4.99**

**Proposed Annual Price: $34.99**

Potential seven-day introductory trial.

Premium features:

- Everything included in Campvia Free
    
- Advanced AI study scheduling
    
- Intelligent workload optimization
    
- Adaptive rescheduling recommendations
    
- Enhanced deadline-change notifications
    
- Advanced calendar integrations
    
- Multiple supported calendar connections
    
- Advanced productivity analytics
    
- Premium planning automations
    
- Higher AI usage allowances
    
- Additional premium personalization
    

#### Subscription Principles

- Premium access must be enforced server-side.
    
- Web subscriptions use Stripe.
    
- Mobile subscriptions follow applicable app-store billing rules.
    
- Existing assignments remain accessible after Pro expires.
    
- Free features must remain free.
    
- No misleading paywalls.
    
- No unlimited AI promises without sustainable operating costs.
    
- Final prices and usage limits require validation.
    

### Additional Revenue Opportunities

Potential future revenue sources:

- Clearly labeled sponsored campus events
    
- Relevant local business promotions
    
- Disclosed affiliate partnerships
    
- University or student organization partnerships
    

Do not sell sensitive student academic information or private planner data to advertisers.

---

## 🎨 5. Brand Identity

**Brand Name:** Campvia

**Tagline:** Your college life, figured out.

### Brand Personality

- Modern
    
- Friendly
    
- Intelligent
    
- Premium
    
- Reliable
    
- Student-focused
    

### Proposed Colors

|Color|Hex|
|---|---|
|Electric Indigo|#5147E5|
|Soft Violet|#8A80FF|
|Fresh Mint|#19B99A|
|Midnight|#101525|
|Cool White|#F7F8FC|

These colors are proposed and awaiting final visual approval.

### Proposed Typography

- Inter
    
- Plus Jakarta Sans
    

### Design Inspiration

- Notion
    
- Linear
    
- Apple
    
- Coursicle
    

Campvia must develop its own visual identity rather than copy these products.

---

## 🖥️ 6. Main Application Sections

### Desktop Navigation

1. Home
    
2. Planner
    
3. My Classes
    
4. Assignments
    
5. Campus
    
6. Campvia AI
    
7. Work & Projects
    

Additional access:

- Notifications
    
- University Settings
    
- Account Settings
    
- Campvia Pro
    
- Help and Support
    

### Mobile Navigation

1. Home
    
2. Planner
    
3. Campus
    
4. AI
    
5. Profile
    

The mobile app should feel native rather than like a compressed desktop website.

---

## 📁 7. Project Directory

**Development Folder:** `college planner`

**Product Name:** Campvia

### Repository Structure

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
│   └── ai/
├── supabase/
├── COLLEGEPLANNER/
├── .claude/
├── .vscode/
├── CLAUDE.md
├── PROJECT_STATE.md
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

This represents the planned development structure. Files and directories that have not yet been created must not be treated as implemented.

---

## 📖 8. Obsidian Knowledge Base

This Obsidian vault is Campvia's long-term project documentation system.

### 01 - Product

- [[Product Vision]]
    
- [[Feature Specification]]
    

### 02 - Design

- [[Brand Identity]]
    
- [[Design System]]
    
- [[User Experience & Screen Flows]]
    

### 03 - Engineering

- [[Technical Architecture]]
    

### 04 - Development

- [[Development Roadmap]]
    
- [[Claude Operating Rules]]
    

### 05 - Research

- [[University Data Sources]]
    
- [[Competitor Analysis]]
    
- [[Canvas Integration Research]]
    
- [[Market, Pricing & AI Cost Research]]
    

### 06 - Launch

- [[Beta Testing Plan]]
    
- [[Marketing Strategy]]
    
- [[Security, Privacy & Legal Checklist]]
    
- [[Final Launch Checklist]]
    

### Project State

Development progress is also maintained in the root-level `PROJECT_STATE.md`.

Documentation may describe future features, but actual implementation status must be verified against the codebase and test results.

---

## 🛠️ 9. Development Environment

### Completed Setup

- VS Code installed and configured
    
- Node.js installed
    
- Git installed
    
- Private GitHub repository created
    
- Local Git repository initialized
    
- Initial commits pushed
    
- Prettier extension installed
    
- ESLint extension installed
    
- Claude Code extension installed
    
- Expo Tools extension installed
    
- Obsidian vault configured
    
- Graphify installed
    
- Graphify project-scoped Claude integration configured
    
- CLAUDE.md created and extended
    
- PROJECT_STATE.md created
    
- Core product documentation written
    
- Canvas calendar-link-only policy decided
    
- Basic Canvas syncing approved as free
    

### Pending Verification

- Confirm all documentation files are saved and accessible
    
- Reconcile older documents with current product decisions
    
- Confirm Claude can read the Obsidian vault
    
- Verify Graphify integration in a Claude session
    
- Commit and push final documentation changes
    
- Confirm all development prerequisites
    

---

## 🚧 10. Development Roadmap

### Phase 0: Project Foundation

- Next.js
    
- Expo
    
- Turborepo
    
- Supabase
    
- Clerk
    
- Google and Apple sign-in
    
- Shared TypeScript packages
    
- Initial testing infrastructure
    

### Phase 1: Design System

- Campvia branding
    
- Website layout
    
- Mobile navigation
    
- Reusable UI components
    
- Dashboard
    
- Light and dark themes
    

### Phase 2: Academic Planner

- Student classes
    
- Assignments
    
- Personal tasks
    
- Weekly timetable
    
- Calendar views
    
- Work schedules
    

### Phase 3: University Course Data

- University providers
    
- Texas Tech course search
    
- Actual course sections
    
- Instructor information
    
- Section selection
    
- Conflict detection
    

### Phase 4: Canvas Integration

- Secure iCalendar feed connection
    
- Assignment importing
    
- Automatic periodic synchronization
    
- Deadline changes
    
- Local progress tracking
    

Basic functionality remains free.

### Phase 5: Campvia AI

- Daily planning
    
- Weekly study schedules
    
- Workload analysis
    
- Assignment prioritization
    
- Advanced Pro automation
    

### Phase 6: Campus Discovery

- University events
    
- Academic calendars
    
- Local news
    
- Event recommendations
    
- Event saving
    

### Phase 7: Campvia Pro

- Stripe subscriptions
    
- Mobile billing
    
- Premium entitlements
    
- Free trials
    
- Advanced feature access
    

### Phase 8: Quality Assurance

- Automated tests
    
- Security verification
    
- Cross-platform testing
    
- Accessibility
    
- Performance
    
- Integration reliability
    

### Phase 9: Texas Tech Beta

- Student testers
    
- Usability research
    
- Feature testing
    
- Bug fixes
    
- Retention measurements
    
- Pricing validation
    

### Phase 10: Public Launch

- Production deployment
    
- App store releases
    
- Legal review
    
- Marketing
    
- Customer support
    
- Monitoring
    

### Phase 11: Expansion

- Additional universities
    
- Advanced schedule generation
    
- Collaborative projects
    
- Degree planning
    
- Additional integrations
    
- University partnerships
    

---

## 🔒 11. Security and Privacy Principles

Campvia must:

- Protect personal student information.
    
- Enforce authentication and authorization.
    
- Use Supabase Row Level Security.
    
- Secure Canvas calendar feed URLs.
    
- Encrypt sensitive credentials.
    
- Validate external URLs.
    
- Prevent cross-user data exposure.
    
- Verify payment transactions.
    
- Apply AI usage limits.
    
- Support account deletion.
    
- Support appropriate data export.
    
- Maintain accurate privacy disclosures.
    
- Respect university data permissions.
    

Security must be part of the initial architecture, not added immediately before launch.

---

## 🤖 12. Claude Code Operating Requirements

Claude Code will serve as Campvia's main AI development assistant.

### Before Development

Claude must:

1. Read `CLAUDE.md`.
    
2. Read `PROJECT_STATE.md`.
    
3. Review Campvia HQ.
    
4. Review relevant Obsidian documentation.
    
5. Inspect existing repository files.
    
6. Review Graphify configuration.
    
7. Identify the current authorized development phase.
    

### During Development

Claude must:

- Follow the approved architecture.
    
- Preserve existing functionality.
    
- Write maintainable code.
    
- Implement real functionality.
    
- Test features.
    
- Protect student data.
    
- Respect Free and Pro entitlement decisions.
    
- Use Canvas calendar links only.
    
- Never fabricate university information.
    
- Keep web and mobile consistent.
    
- Track progress.
    

### After Development Milestones

Claude must:

- Update `PROJECT_STATE.md`.
    
- Update relevant Obsidian notes.
    
- Document completed and incomplete work.
    
- Record important technical decisions.
    
- Update Graphify when appropriate.
    
- Report tests and failures accurately.
    
- Prepare changes for Git review.
    

Do not automatically deploy to production, perform destructive operations, or push changes without authorization.

### Source of Truth

When older documentation conflicts with newer approved decisions, Claude must follow the current Master Feature Specification and explicitly record the conflict for correction.

---

## 📊 13. Current Project Status

|Area|Status|
|---|---|
|Brand name|Selected|
|Product vision|Documented|
|Core features|Documented|
|Technical architecture|Planned|
|Design system|Drafted|
|Development roadmap|Documented|
|University research|Initial research|
|Canvas integration policy|Approved|
|Free vs. Pro features|Approved direction|
|Security planning|Documented|
|Marketing planning|Documented|
|Beta planning|Documented|
|Website|Not started|
|Mobile app|Not started|
|Database|Not started|
|Authentication|Not started|
|Subscriptions|Not started|
|AI features|Not started|

**Development Stage:** Pre-development.

No application features should be considered implemented until actual code and tests verify them.

---

## 🎯 14. Current Priorities

- Select the Campvia name.
    
- Choose the technology stack.
    
- Configure VS Code.
    
- Configure GitHub.
    
- Configure Obsidian.
    
- Install Graphify.
    
- Document major product requirements.
    
- Document the technical architecture.
    
- Create the development roadmap.
    
- Establish the Canvas calendar-link-only policy.
    
- Approve free basic Canvas syncing.
    
- Reconcile remaining older documentation.
    
- Verify Claude's access to all documentation.
    
- Commit project documentation to GitHub.
    
- Authorize Phase 0 development.
    
- Begin implementing the actual application.
    

---

## 🚀 15. Long-Term Vision

Campvia should become a recognizable college productivity brand serving students across universities.

Students should eventually be able to open Campvia and understand:

- Their next class.
    
- Their upcoming deadlines.
    
- Their available study time.
    
- Their work responsibilities.
    
- Their most important priorities.
    
- Events happening around campus.
    
- What Campvia AI recommends they do next.
    

### The Experience We're Building

A student opens Campvia and sees:

"You have three assignments due tomorrow, work at 5 PM, and an exam on Friday. Here's your recommended study schedule and what's happening on campus this week."

The application should make college organization feel easier without requiring constant manual planning.

---

## ✅ 16. Final Approved Product Decisions

|Decision|Direction|
|---|---|
|Product Name|Campvia|
|Tagline|Your college life, figured out.|
|Development Folder|college planner|
|Initial University|Texas Tech University|
|Website|Next.js on Vercel|
|Mobile|React Native + Expo|
|Database|Supabase|
|Authentication|Clerk|
|Social Login|Google + Apple|
|Web Payments|Stripe|
|Canvas Integration|iCalendar feed links only|
|Basic Canvas Sync|Free|
|Course Schedule Builder|Free|
|Manual Assignments|Free|
|Campus Discovery|Free|
|Basic AI|Limited Free access|
|Advanced AI|Campvia Pro|
|Advanced Automation|Campvia Pro|
|Proposed Monthly Price|$4.99|
|Proposed Annual Price|$34.99|
|Development AI|Claude Code|
|Documentation|Obsidian|
|Code Intelligence|Graphify|
|Version Control|GitHub|

Final pricing, AI usage allowances, selected models, design assets, and operational infrastructure details require further validation.

---

# Campvia

_Your college life, figured out._

**Current Status:** Pre-development

**Next Milestone:** Reconcile project documentation, verify the development environment, and prepare Claude Code for Phase 0.

**Our Goal:** Build a secure, polished, genuinely useful college platform that students want to use every day.