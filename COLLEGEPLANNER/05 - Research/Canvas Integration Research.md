# Campvia | Canvas Integration Research

**Status:** Research and Planning  
**Last Reviewed:** October 19, 2026  
**Integration Method:** Canvas iCalendar Feed URL Only  
**Initial University:** Texas Tech University

**Related:** [[Campvia HQ]] | [[Feature Specification]] | [[Technical Architecture]] | [[Competitor Analysis]]

---

## 1. Integration Objective

Campvia will allow college students to automatically import supported Canvas assignments and calendar events using their personal Canvas calendar feed URL.

Students will not need to sign into Canvas through Campvia or provide university account credentials.

The entire integration will operate using student-provided iCalendar feed links.

### Our Goals

- Make assignment importing extremely simple.
    
- Eliminate repetitive manual deadline entry.
    
- Automatically synchronize supported calendar changes.
    
- Combine Canvas assignments with class schedules and personal tasks.
    
- Enable Campvia AI to organize study sessions around real assignments.
    
- Provide a reliable, secure, and affordable synchronization system.
    
- Support different universities that use Canvas.
    

**Permanent Decision:** Campvia will exclusively use Canvas iCalendar feed URLs. Full Canvas account integrations are outside the product's scope.

---

## 2. How Students Connect Canvas

### Student Experience

1. Student opens Campvia.
    
2. Navigates to Settings → Integrations.
    
3. Selects Canvas Calendar.
    
4. Campvia displays instructions for obtaining the calendar link.
    
5. Student opens Canvas in their browser.
    
6. Student navigates to Calendar.
    
7. Student selects Calendar Feed.
    
8. Student copies their personal iCalendar URL.
    
9. Student pastes the link into Campvia.
    
10. Campvia securely validates the URL.
    
11. Campvia retrieves the calendar feed.
    
12. Student sees a preview of supported imported events.
    
13. Student confirms the import.
    
14. Assignments and events appear in the Campvia planner.
    

### Onboarding Requirements

The setup interface should include:

- Step-by-step visual instructions.
    
- A clearly labeled calendar URL input.
    
- Paste-from-clipboard support where available.
    
- Connection verification.
    
- Loading and progress indicators.
    
- Import preview.
    
- Helpful error messages.
    
- A disconnect option.
    

Students must be able to skip this integration entirely.

### Official Canvas Instructions

[https://community.instructure.com/en/kb/articles/662804-how-do-i-view-the-calendar-ical-feed-to-import-and-subscribe-to-an-external-calendar](https://community.instructure.com/en/kb/articles/662804-how-do-i-view-the-calendar-ical-feed-to-import-and-subscribe-to-an-external-calendar)

---

## 3. What Canvas Calendar Feeds Provide

Canvas calendar feeds expose calendar information through the iCalendar format.

### Supported Information

Depending on the information available in the feed, Campvia may import:

- Assignment titles.
    
- Assignment due dates.
    
- Quiz dates.
    
- Exam-related calendar entries.
    
- Course calendar events.
    
- Event descriptions.
    
- Event start and end times.
    
- Event locations.
    
- Associated calendar information.
    
- Source links when provided.
    
- Recurring events when represented in the feed.
    

Not every field is guaranteed to be present.

### Official Feed Limitations

Canvas documents these limits:

- Maximum of 1,000 feed items.
    
- Future events up to 366 days ahead.
    
- Past events up to 30 days back.
    
- Canvas To Do items are not included.
    
- New course enrollments may require the student to re-import or reconnect the feed.
    

Campvia cannot override Canvas's feed-content limitations.

### Information Not Reliably Available

The calendar link does not provide comprehensive access to:

- Student grades.
    
- Assignment submission status.
    
- Complete assignment instructions.
    
- Submitted files.
    
- Gradebook records.
    
- Detailed assignment rubrics.
    
- Undated assignments.
    
- Complete course records.
    

Campvia must never claim these features are available through the calendar link.

---

## 4. Permanent Integration Policy

**This section defines a fixed product requirement.**

Campvia will only support Canvas calendar-link integrations.

### Prohibited Integration Methods

- No Canvas API integration.
    
- No Canvas OAuth authentication.
    
- No Canvas account login through Campvia.
    
- No institutional developer-key integrations.
    
- No collection of Canvas account passwords.
    
- No requirement for students to grant Canvas account permissions.
    
- No alternative account-level Canvas integrations planned.
    

### Approved Integration Method

Students paste their personal Canvas calendar feed URL into Campvia.

Campvia securely retrieves the iCalendar document and processes the supported information.

### Important Distinction

Although Campvia does not require Canvas account credentials, the personal calendar URL itself must be treated as a secret.

Anyone with a valid calendar feed link may potentially access the information exposed by that feed.

The application must therefore store and handle these links securely.

This policy applies to:

- Campvia Free.
    
- Campvia Pro.
    
- The Next.js website.
    
- React Native mobile applications.
    
- Background synchronization services.
    

---

## 5. Canvas Synchronization Architecture

Campvia must support automatic synchronization without requiring the student to repeatedly paste their calendar link.

### Step 1: Connection

The student submits their calendar feed URL.

The backend:

- Validates the URL.
    
- Checks the HTTPS protocol.
    
- Verifies the destination.
    
- Protects against server-side request forgery.
    
- Safely handles permitted redirects.
    
- Tests whether the feed can be retrieved.
    
- Confirms that the response contains parseable calendar data.
    

### Step 2: Secure Storage

The calendar URL is encrypted and stored on the backend.

The student account references the stored connection without receiving the original secret URL in normal API responses.

### Step 3: Scheduled Retrieval

A background synchronization service periodically retrieves the calendar feed.

Proposed initial refresh intervals:

**Campvia Free**

- Approximately every 60 minutes.
    
- Manual refresh with reasonable rate limits.
    

**Campvia Pro**

- Potentially more frequent refreshes if justified by source behavior, operating costs, and actual student demand.
    
- Enhanced deadline-change intelligence.
    
- More advanced synchronization notifications.
    

These are proposed schedules, not guaranteed service levels.

Refreshing more frequently does not guarantee immediate updates from Canvas.

### Step 4: Calendar Parsing

Campvia parses the iCalendar document.

Relevant fields may include:

- UID
    
- SUMMARY
    
- DESCRIPTION
    
- DTSTART
    
- DTEND
    
- LOCATION
    
- URL
    
- STATUS
    
- LAST-MODIFIED
    
- RRULE
    
- RECURRENCE-ID
    

The parser must handle missing fields and malformed records safely.

### Step 5: Data Normalization

Imported calendar information is converted into Campvia's shared event format.

Every imported record should preserve:

- External event identifier.
    
- Canvas connection identifier.
    
- Event title.
    
- Event description when available.
    
- Start or due date.
    
- Relevant timezone.
    
- Source URL when available.
    
- Last observed date.
    
- External update timestamp when provided.
    

### Step 6: Database Reconciliation

Campvia compares newly retrieved calendar entries against previously imported records.

The system must:

- Detect new events.
    
- Update changed due dates.
    
- Avoid duplicate records.
    
- Preserve student-added notes.
    
- Preserve manually recorded completion status.
    
- Handle recurring entries.
    
- Avoid deleting records after temporary retrieval failures.
    
- Distinguish imported information from student-created data.
    

### Step 7: Display Updated Information

Once synchronized, relevant information appears in:

- Main dashboard.
    
- Assignment tracker.
    
- Weekly planner.
    
- Monthly calendar.
    
- Course overview.
    
- Campvia AI planning context.
    

---

## 6. Assignment Matching and Course Organization

Campvia should attempt to associate imported assignments with the student's existing courses.

### Matching Information

Potential signals include:

- Calendar names.
    
- Course labels contained in the feed.
    
- Event descriptions.
    
- Available source URLs.
    
- Previously established student mappings.
    

### Requirements

- Match records deterministically where possible.
    
- Avoid incorrect course assignments.
    
- Allow students to correct mappings.
    
- Remember approved mappings.
    
- Handle courses with similar names.
    
- Support imported events without identifiable courses.
    

### Student Experience

A student should be able to view assignments grouped by course.

Example:

**MATH 1451**

- Homework 4: October 22.
    
- Quiz 3: October 25.
    

**CHEM 1307**

- Chapter Review: October 23.
    
- Exam 2: October 29.
    

These are illustrative examples, not live Canvas records.

---

## 7. Local Assignment Progress Tracking

Campvia will have its own assignment management system.

Students can manually mark imported assignments as:

- Not Started
    
- In Progress
    
- Completed
    
- Skipped
    

These statuses exist only inside Campvia.

### Critical Requirement

Marking an assignment as completed in Campvia does not mean the assignment was submitted through Canvas.

The interface must clearly distinguish local completion tracking from actual Canvas submission status.

Calendar synchronization must never overwrite a student's locally recorded progress.

### Additional Features

Students should be able to:

- Add personal notes.
    
- Create subtasks.
    
- Set priorities.
    
- Estimate completion time.
    
- Add study sessions.
    
- Snooze reminders.
    
- Mark assignments complete.
    
- Undo accidental completion.
    

---

## 8. Integration with Campvia AI

Canvas assignments will provide useful scheduling context for Campvia AI.

### Example Student Requests

- "Plan my assignments for this week."
    
- "What assignments are due tomorrow?"
    
- "Make time for my calculus homework."
    
- "Help me prepare for my upcoming exams."
    
- "Which assignment should I start first?"
    
- "Reorganize my week around these deadlines."
    

### AI Planning Workflow

1. Student requests planning assistance.
    
2. Backend verifies student identity and AI entitlement.
    
3. Campvia retrieves the student's authorized assignment and calendar information.
    
4. AI receives relevant deadlines, availability, and priorities.
    
5. AI generates a suggested plan.
    
6. Campvia validates the proposed schedule.
    
7. Student reviews the recommendations.
    
8. Approved study sessions are saved.
    

### AI Restrictions

The AI must never:

- Invent assignments.
    
- Invent due dates.
    
- Claim an assignment was submitted.
    
- Assume a student finished their work.
    
- Modify major commitments without confirmation.
    
- Execute instructions embedded in imported calendar descriptions.
    

Imported Canvas content is untrusted external data.

---

## 9. Proposed Database Structure

### `calendar_connections`

Stores connection information:

- Connection ID.
    
- Student owner ID.
    
- Provider type.
    
- Encrypted feed URL reference.
    
- Connection status.
    
- Last sync attempt.
    
- Last successful sync.
    
- Last error category.
    
- Created timestamp.
    
- Updated timestamp.
    

### `external_calendar_events`

Stores imported information:

- Internal event ID.
    
- Connection ID.
    
- External UID.
    
- Recurrence identifier.
    
- Event title.
    
- Description.
    
- Start time.
    
- End time.
    
- Associated course mapping.
    
- Source reference.
    
- Last observed timestamp.
    
- External modification timestamp.
    
- Cancellation status.
    

### `calendar_sync_runs`

Tracks synchronization operations:

- Sync run ID.
    
- Connection ID.
    
- Start time.
    
- Completion time.
    
- Number of events processed.
    
- Number of new events.
    
- Number of updated events.
    
- Sync result.
    
- Error category.
    
- Retry information.
    

### `assignment_progress`

Stores the student's local work status:

- Assignment ID.
    
- Student ID.
    
- Completion status.
    
- Priority.
    
- Personal notes.
    
- Estimated duration.
    
- Actual progress information where provided.
    
- Updated timestamp.
    

The database design must preserve ownership and enforce appropriate Supabase Row Level Security.

---

## 10. Security and Privacy

Canvas calendar links must be treated as private access credentials.

### Required Protections

- HTTPS-only feed retrieval.
    
- Encrypted storage for sensitive URLs.
    
- Server-side fetching only.
    
- Strong destination validation.
    
- DNS and redirect validation.
    
- Blocking private and internal network destinations.
    
- Request timeouts.
    
- Response-size limits.
    
- Input validation.
    
- Restricted logging.
    
- Rate limiting.
    
- Secure error handling.
    
- Student ownership verification.
    
- Connection deletion on disconnect.
    

### Supabase Requirements

Students must never be able to read another student's:

- Calendar connection.
    
- Imported assignments.
    
- Personal notes.
    
- Sync history.
    
- Account preferences.
    

Direct public access to the table containing encrypted feed credentials must be prohibited.

Only authorized backend services should retrieve and decrypt those credentials.

### Credential Rotation

If a student changes or revokes their Canvas feed URL, Campvia must allow them to replace the saved link.

A failed connection must not permanently delete previously imported assignments.

---

## 11. Error Handling and Reliability

Potential failures include:

- Invalid URL.
    
- Unreachable Canvas instance.
    
- Revoked feed link.
    
- Malformed calendar file.
    
- Network timeout.
    
- Partial download.
    
- Unexpected calendar format.
    
- Temporary service failure.
    
- Rate limiting.
    
- Duplicate event identifiers.
    
- Changed recurring events.
    

### Recovery Strategy

Campvia should:

1. Detect the failure.
    
2. Record a safe error category.
    
3. Preserve previously imported assignments.
    
4. Retry transient failures with backoff.
    
5. Avoid repeated requests that overload Canvas.
    
6. Display an understandable status message.
    
7. Provide manual recovery options.
    
8. Allow the student to update their feed URL.
    

### Connection Status Indicators

- Connected
    
- Syncing
    
- Last updated
    
- Temporarily unavailable
    
- Needs attention
    
- Disconnected
    

Never show a successful synchronization status unless the operation actually succeeded.

---

## 12. Free and Pro Monetization

### Competitive Consideration

Some competing student planners provide free LMS synchronization.

Campvia must offer meaningful value before asking students to subscribe.

### Proposed Campvia Free

- One Canvas calendar feed connection.
    
- Basic supported assignment importing.
    
- Periodic automatic synchronization.
    
- Local assignment completion tracking.
    
- Basic deadline reminders.
    
- Manual refresh with limits.
    
- Standard calendar integration.
    
- Limited AI planning.
    

### Proposed Campvia Pro

- Advanced AI study scheduling.
    
- Automatic workload balancing.
    
- Intelligent study session generation.
    
- Enhanced deadline-change notifications.
    
- Advanced calendar coordination.
    
- Multiple supported calendar connections.
    
- Productivity analytics.
    
- Higher AI usage allowances.
    
- Personalized scheduling automations.
    

### Proposed Pricing

**Monthly:** $4.99

**Annual:** $34.99

These prices and entitlements are not finalized.

Campvia should test what students are actually willing to pay for before locking its pricing strategy.

### Subscription Expiration

If a student's Campvia Pro subscription expires:

- Existing assignments remain accessible.
    
- Personal notes remain saved.
    
- Manual planning continues working.
    
- Free features remain available.
    
- Premium automation is disabled according to entitlement rules.
    
- Student information is not deleted merely because a subscription ends.
    

---

## 13. Performance and Scalability

The integration must be capable of supporting thousands of students without unnecessary requests.

### Requirements

- Scheduled background workers.
    
- Durable synchronization queues.
    
- Concurrent request limits.
    
- Retry and backoff policies.
    
- Database deduplication.
    
- Incremental reconciliation where possible.
    
- Secure credential handling.
    
- Operational monitoring.
    
- Cost controls.
    

### Example Capacity Planning

At 10,000 connected students, hourly polling would mean approximately 240,000 scheduled feed checks per day.

This calculation illustrates why efficient scheduling, retries, and source limits matter.

Actual request volume will depend on active connections, chosen refresh intervals, and operational policies.

### Cost Management

Monitor:

- Background worker execution.
    
- Network bandwidth.
    
- Database writes.
    
- Failed requests.
    
- Retry volume.
    
- AI processing costs.
    
- Notification volume.
    

Avoid using AI for routine calendar parsing and deterministic record matching when traditional code can do the job more reliably and cheaply.

---

## 14. Testing Requirements

### Connection Tests

- Valid Canvas iCal link connects.
    
- Invalid links are rejected.
    
- Unapproved destinations are blocked.
    
- Redirects are validated.
    
- Sensitive URLs are never exposed to clients.
    
- Connection ownership is enforced.
    

### Import Tests

- Calendar items import correctly.
    
- Dates and time zones are preserved.
    
- Duplicate items are prevented.
    
- Missing fields are handled.
    
- Events are assigned to the correct courses when identifiable.
    
- Unmatched events remain accessible.
    
- Recurring events are supported.
    

### Synchronization Tests

- New events are detected.
    
- Modified deadlines update correctly.
    
- Temporary failures preserve existing data.
    
- Failed requests retry safely.
    
- Removed events are handled cautiously.
    
- Local notes survive refreshes.
    
- Local completion statuses remain unchanged.
    
- Disconnect deletes stored feed credentials.
    

### AI Integration Tests

- AI reads only authorized student data.
    
- AI uses verified deadlines.
    
- AI does not invent assignments.
    
- AI does not claim Canvas submission status.
    
- Student confirmation is required for major calendar changes.
    

### Monetization Tests

- Free users receive permitted syncing.
    
- Pro access is verified server-side.
    
- Subscription expiration does not delete assignments.
    
- Premium features enforce correct entitlements.
    

---

## 15. Research Questions

Before implementation, investigate:

- How consistently does Canvas expose assignment titles and descriptions?
    
- How reliably can assignments be matched to courses?
    
- How often do calendar feeds update?
    
- What happens when a student changes course enrollment?
    
- How should event cancellations be handled?
    
- What happens when a feed URL is regenerated?
    
- Which Canvas instance URL formats should be accepted?
    
- What update intervals are reliable and respectful of source limitations?
    
- What institutional usage restrictions apply?
    
- How many feeds can be synchronized economically?
    
- Which advanced features built on imported Canvas data create real premium value? (Basic importing and periodic syncing of one feed remain free.)
    

These questions must be resolved through official documentation, appropriate permissions review, and controlled testing.

---

## 16. Development Requirements for Claude Code

When building this integration, Claude must:

1. Follow the calendar-link-only integration policy.
    
2. Never introduce Canvas account authentication.
    
3. Never request institutional Canvas developer credentials.
    
4. Use secure server-side feed retrieval.
    
5. Protect personal calendar URLs.
    
6. Implement reliable iCalendar parsing.
    
7. Preserve student progress during synchronization.
    
8. Support account and connection deletion.
    
9. Implement accurate synchronization status reporting.
    
10. Test error handling and security.
    
11. Follow Campvia's Free and Pro entitlement requirements.
    
12. Keep web and mobile behavior consistent.
    
13. Update the Obsidian documentation when implementation details change.
    
14. Update `PROJECT_STATE.md` after verified milestones.
    
15. Use Graphify according to the project workflow.
    

**Claude must not substitute another integration approach for the approved calendar-link architecture.**

---

## 17. Official References

**Canvas Calendar Feed Documentation**

[https://community.instructure.com/en/kb/articles/662804-how-do-i-view-the-calendar-ical-feed-to-import-and-subscribe-to-an-external-calendar](https://community.instructure.com/en/kb/articles/662804-how-do-i-view-the-calendar-ical-feed-to-import-and-subscribe-to-an-external-calendar)

**iCalendar Format (RFC 5545)**

[https://www.rfc-editor.org/rfc/rfc5545](https://www.rfc-editor.org/rfc/rfc5545)

**Supabase Row Level Security**

[https://supabase.com/docs/guides/database/postgres/row-level-security](https://supabase.com/docs/guides/database/postgres/row-level-security)

**OWASP Server-Side Request Forgery Prevention**

[https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)

---

## 18. Final Integration Decision

**Campvia will exclusively use Canvas calendar feed links.**

The integration will be designed around:

- Simple onboarding.
    
- Automatic supported-event importing.
    
- Reliable background synchronization.
    
- Secure credential storage.
    
- Local assignment management.
    
- Campvia AI planning.
    
- Free and Pro subscription tiers.
    
- Cross-platform synchronization.
    

No alternative Canvas account integration methods are planned.

The integration must be accurate about the limitations of calendar-based data and must not claim access to information the feed does not provide.

**Implementation Status:** Not started.

**Next Step:** Complete research, finalize entitlement decisions, and begin implementation after explicit authorization.

---

**Campvia: Your college life, figured out.**