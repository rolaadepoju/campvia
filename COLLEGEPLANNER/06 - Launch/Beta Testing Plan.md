# Campvia | Beta Testing Plan

**Status:** Pre-development planning  
**Product:** Campvia  
**Initial Beta University:** Texas Tech University  
**Target Platforms:** Web, iOS, Android

**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Feature Specification]] | [[Technical Architecture]] | [[Development Roadmap]] | [[Competitor Analysis]]

---

## 1. Beta Testing Objective

Campvia must be tested with real college students before its public launch.

The purpose of beta testing is to validate:

- Product reliability
    
- Student usability
    
- Assignment accuracy
    
- Course scheduling
    
- Canvas calendar synchronization
    
- AI planning usefulness
    
- Campus event accuracy
    
- Cross-platform synchronization
    
- Subscription functionality
    
- Student retention
    

**Primary Goal:** Confirm that Campvia genuinely makes college life easier and is reliable enough for students to trust with important deadlines.

## 2. Beta Testing Strategy

Campvia will use a staged testing process rather than launching all features simultaneously.

### Stage 1: Internal Alpha

**Participants:** Development team and authorized testers.

Focus:

- Authentication
    
- Database security
    
- Course scheduling
    
- Assignment management
    
- Calendar synchronization
    
- Basic AI planning
    
- Website and mobile stability
    

Use test accounts and non-production payment credentials.

Do not invite outside students until critical workflows are functional.

### Stage 2: Closed Texas Tech Beta

**Initial target:** 15–25 students.

Recruit students with different:

- Majors
    
- Academic years
    
- Class schedules
    
- Work responsibilities
    
- Study habits
    
- Device types
    

Invite participants directly and provide clear instructions explaining that Campvia is still being tested.

### Stage 3: Expanded Campus Beta

**Proposed target:** 100–250 students, only after the closed beta meets its quality requirements.

Focus on:

- Real student usage patterns
    
- Data synchronization reliability
    
- Performance under increased load
    
- User retention
    
- Premium feature interest
    
- Campus event usefulness
    

Expansion must be based on demonstrated reliability rather than an arbitrary launch deadline.

## 3. Testing Platforms

### Website

- Chrome
    
- Safari
    
- Firefox
    
- Edge
    
- Desktop layouts
    
- Mobile browser layouts
    

### iOS

Distribute eligible beta builds through Apple TestFlight.

Test:

- iPhone navigation
    
- Authentication
    
- Notifications
    
- Calendar interactions
    
- Background and foreground behavior
    
- Account synchronization
    

### Android

Use Google Play's appropriate internal or closed testing tracks.

Test:

- Android authentication
    
- Notifications
    
- Navigation
    
- Device compatibility
    
- Calendar interactions
    
- Account synchronization
    

Do not rely only on Expo Go to validate production behavior.

## 4. Critical User Journey Tests

### Account Creation

- Student creates an account with Google.
    
- Student creates an account with Apple.
    
- Student signs in through supported email authentication.
    
- Student selects their university.
    
- Student completes onboarding.
    
- Student signs out and signs back in.
    
- Student accesses the same account on another device.
    

### Class Scheduling

- Student searches an available course.
    
- Student selects the correct academic term.
    
- Student reviews verified class sections.
    
- Student adds a section.
    
- Class appears in the weekly schedule.
    
- Conflicting classes generate warnings.
    
- Student removes or changes a class.
    
- Student creates a manual course.
    

### Assignment Management

- Student creates an assignment.
    
- Student edits its deadline.
    
- Student adds subtasks.
    
- Student marks the assignment complete.
    
- Student reverses completion.
    
- Changes synchronize between devices.
    
- Assignment reminders work.
    

### Canvas Calendar Integration

Campvia exclusively uses student-provided Canvas iCalendar feed links.

Test:

- Student connects a valid personal calendar URL.
    
- Supported assignments import correctly.
    
- Duplicate events are prevented.
    
- Updated due dates synchronize.
    
- Local completion information is preserved.
    
- Connection failures are handled gracefully.
    
- Student can disconnect the integration.
    
- Stored calendar credentials are protected.
    
- The interface does not falsely claim access to Canvas submission status or grades.
    

No Canvas API or OAuth integration is part of beta testing.

### Campvia AI

- Student requests a daily study plan.
    
- Student requests a weekly study plan.
    
- AI considers real class schedules.
    
- AI uses accurate assignment deadlines.
    
- AI recognizes work commitments.
    
- AI identifies schedule conflicts.
    
- Student reviews suggestions before applying changes.
    
- AI usage limits work.
    
- AI does not fabricate assignments or deadlines.
    

### Campus Discovery

- Events have verified dates.
    
- Events link to reliable sources.
    
- Students can filter events.
    
- Students can save events.
    
- Saved events appear in the planner.
    
- Expired events are handled correctly.
    
- Local events are distinguished from university-sponsored events.
    

### Campvia Pro

- Free users retain access to all promised free features.
    
- Premium features display accurate pricing.
    
- Test payments work.
    
- Premium entitlements activate correctly.
    
- Expired subscriptions lose only the appropriate premium access.
    
- Cancellations work.
    
- Existing student data remains accessible.
    
- Web and mobile entitlement status stays consistent.
    

## 5. Beta Participant Onboarding

Students should receive:

1. A brief introduction to Campvia.
    
2. An explanation that the product is in beta.
    
3. Information about what data will be collected.
    
4. A testing invitation.
    
5. Instructions for creating an account.
    
6. Guidance on connecting Canvas through a calendar link.
    
7. A way to report bugs.
    
8. A way to submit feature suggestions.
    
9. Support contact information.
    

Students must not be required to disclose Canvas passwords or university login credentials.

Beta participants should be told to continue using official university systems to verify important deadlines.

## 6. Feedback Collection

Collect feedback through:

- In-app feedback
    
- Optional surveys
    
- Structured usability sessions
    
- Bug reports
    
- User interviews
    
- Privacy-conscious product analytics
    

### Example Questions

- How easy was Campvia to set up?
    
- Were you able to add your classes?
    
- Did Canvas importing work correctly?
    
- Were assignment deadlines accurate?
    
- Did AI planning help you?
    
- Which feature did you use most?
    
- What was confusing?
    
- What would make you use Campvia every day?
    
- Would you recommend Campvia to a friend?
    
- Would you pay for Campvia Pro?
    
- Which premium features are actually valuable?
    

Avoid collecting unnecessary sensitive academic information through feedback forms.

## 7. Key Performance Indicators

### Activation

Measure how many students:

- Complete onboarding
    
- Add at least one class
    
- Add or import an assignment
    
- Create a planning schedule
    
- Return for another session
    

### Engagement

Measure:

- Weekly active students
    
- Planning sessions
    
- Assignment interactions
    
- Canvas connection usage
    
- Campus discovery usage
    
- AI planning usage
    

### Reliability

Measure:

- Authentication failures
    
- Calendar synchronization failures
    
- Application crashes
    
- Failed database operations
    
- Incorrect deadlines
    
- Notification delivery failures
    
- Payment entitlement errors
    

### Premium Interest

Measure:

- Students viewing premium features
    
- Trial interest
    
- Willingness to pay
    
- Feature preferences
    
- Subscription conversion during authorized pricing tests
    

Positive comments alone are not proof that students will subscribe.

## 8. Proposed Quality Gates

The following are initial targets, subject to refinement during testing.

### Critical Requirements

- No known critical cross-user data exposure.
    
- No known unauthorized subscription access.
    
- No known systematic corruption of assignment deadlines.
    
- No known critical payment verification vulnerability.
    
- No known reproducible crash blocking a primary student workflow.
    
- All key account management actions function correctly.
    

### Reliability Targets

Potential initial targets:

- At least 99% successful core task operations under normal supported conditions.
    
- At least 99% successful Canvas sync attempts when feeds are reachable and valid.
    
- No known critical data-loss defects.
    
- Accurate timezone handling across tested scenarios.
    
- No known critical accessibility barriers to primary workflows.
    

Actual results must be measured. These numbers are targets, not claims about existing performance.

## 9. Bug Severity

### Critical

Examples:

- Student data visible to unauthorized users.
    
- Lost or corrupted assignment records.
    
- Exposed integration credentials.
    
- Incorrect subscription charges.
    
- Authentication bypass.
    
- Widespread application outage.
    

**Action:** Block launch and prioritize immediate investigation.

### High

Examples:

- Canvas import consistently fails.
    
- Class scheduling becomes unusable.
    
- Important deadline changes are processed incorrectly.
    
- Major mobile navigation failure.
    

**Action:** Fix before broad release.

### Medium

Examples:

- Incorrect UI state.
    
- Intermittent noncritical errors.
    
- Formatting or layout problems.
    
- Slow loading in secondary features.
    

**Action:** Prioritize according to user impact.

### Low

Examples:

- Minor visual inconsistencies.
    
- Cosmetic animations.
    
- Nonessential interface polish.
    

**Action:** Resolve when appropriate.

## 10. Security and Privacy Testing

Required validation:

- Authentication and session handling
    
- Supabase Row Level Security
    
- Cross-user data isolation
    
- Secure Canvas URL storage
    
- Protection against malicious URLs
    
- Payment webhook verification
    
- Account deletion
    
- Protected API secrets
    
- AI usage authorization
    
- Rate limiting
    
- Input validation
    
- Error and audit logging
    

Never put real student credentials or private calendar URLs into public bug reports, screenshots, or GitHub commits.

## 11. AI Testing Standards

AI responses must be evaluated for:

- Correct use of real assignment information.
    
- Realistic time estimates.
    
- Awareness of fixed class meetings.
    
- Respect for work and personal commitments.
    
- No fabricated deadlines.
    
- No invented campus events.
    
- Confirmation before important schedule modifications.
    
- Appropriate behavior when data is missing.
    
- Proper handling of malicious instructions embedded in imported content.
    

AI-generated plans should be judged by actual student usefulness, not just whether the responses sound impressive.

## 12. Beta Release Workflow

Before each beta update:

1. Review code changes.
    
2. Run relevant automated tests.
    
3. Verify database migrations.
    
4. Check authentication.
    
5. Verify critical planner workflows.
    
6. Test changed integrations.
    
7. Confirm environment configuration.
    
8. Review known issues.
    
9. Publish release notes.
    
10. Deploy to the approved beta environment.
    
11. Monitor errors after release.
    

Use appropriate staging environments.

Do not deploy untested changes directly into production.

## 13. Privacy and Consent

Beta participants should receive clear information about:

- Data collected.
    
- Purpose of data collection.
    
- AI provider processing when applicable.
    
- Calendar feed handling.
    
- Analytics.
    
- Data retention.
    
- Account deletion.
    
- How to request support.
    

Avoid collecting grades, academic records, or private content unless necessary for an explicitly supported feature.

Use anonymous or aggregated reporting where practical.

## 14. Beta Completion Criteria

The beta may be considered successful when:

- Students consistently complete important workflows.
    
- Critical security problems have been resolved.
    
- Course schedules are accurate for supported integrations.
    
- Canvas synchronization performs reliably.
    
- Students find AI planning useful.
    
- Cross-platform data remains consistent.
    
- Billing workflows are tested.
    
- The application remains stable under expected usage.
    
- Major feedback has been reviewed.
    
- Remaining limitations are documented.
    

A successful beta does not automatically mean the product is ready for public launch. Separate launch readiness checks are still required.

## 15. Open Tasks

- Establish beta testing environment.
    
- Configure TestFlight.
    
- Configure Google Play testing.
    
- Create participant invitation process.
    
- Prepare student consent information.
    
- Establish bug reporting.
    
- Establish support email.
    
- Build release checklist.
    
- Define analytics events.
    
- Configure crash monitoring.
    
- Recruit initial students.
    
- Conduct usability sessions.
    
- Evaluate beta results.
    
- Approve expanded beta.
    
- Complete launch readiness review.
    

---

## Final Principle

Campvia must be reliable enough that students can trust it with their actual schedules, assignments, and responsibilities.

**A beautiful interface means nothing if students miss deadlines because our app got something wrong.**

**Current Status:** Planning only. No beta testing has started.

**Campvia: Your college life, figured out.**