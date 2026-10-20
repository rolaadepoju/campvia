# Campvia | User Experience & Screen Flows

**Status:** Pre-development specification  
**Product:** Campvia  
**Platforms:** Website, iOS, Android

**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Feature Specification]] | [[Design System]] | [[Technical Architecture]]

---

## 1. Experience Vision

Campvia should make organizing college life feel effortless.

Students should spend less time entering information, managing separate calendars, and searching university websites.

The user experience must be intuitive for first-time users while remaining powerful enough for students with complicated academic and personal schedules.

**Primary UX Goal:** A student should understand what matters today within five seconds of opening Campvia.

## 2. First-Time Onboarding

### Screen 1: Welcome

Display:

- Campvia logo
    
- Tagline: Your college life, figured out.
    
- Brief product introduction
    
- Get Started button
    
- Sign In option
    

### Screen 2: Authentication

Provide:

- Continue with Google
    
- Continue with Apple
    
- Email sign-up and sign-in
    
- Password recovery or supported passwordless options
    
- Terms and Privacy Policy links
    

Use Clerk for authentication.

### Screen 3: University Selection

Students can:

- Search by university name
    
- Search by abbreviation
    
- Select their campus
    
- See whether automated course data is supported
    

Initially prioritize Texas Tech University.

Unsupported schools must still have access to manual planning features.

### Screen 4: Academic Profile

Ask for:

- Current academic term
    
- Major (optional)
    
- Expected graduation year (optional)
    
- Preferred class schedule settings
    
- Time zone
    

Avoid unnecessarily collecting sensitive personal information.

### Screen 5: Import Classes

Offer three methods:

1. Search official university course offerings.
    
2. Add classes manually.
    
3. Skip and complete setup later.
    

Students must not be forced to pay to add classes.

### Screen 6: Canvas Integration

Explain the benefits of importing a Canvas calendar feed.

Provide:

- Instructions for finding the calendar URL
    
- Secure URL input
    
- Import preview
    
- Sync limitations
    
- Clear statement that one Canvas feed, basic importing, and periodic automatic syncing are included in Campvia Free
    

Do not present Campvia Pro or a Pro trial as required to connect Canvas, import assignments, or receive periodic syncing.

Students should be able to skip this step.

Do not imply that Canvas calendar links provide grades or submission statuses.

### Screen 7: Personal Preferences

Optional setup:

- Study preferences
    
- Typical work availability
    
- Reminder preferences
    
- Preferred daily planning time
    
- Theme preference
    

### Screen 8: Welcome Dashboard

Present the personalized dashboard.

Show helpful empty states when no classes or assignments have been added.

Onboarding should remain short, resumable, and skippable where appropriate.

---

## 3. Main Navigation

### Desktop Website

Primary navigation:

- Home
    
- Planner
    
- Classes
    
- Assignments
    
- Campus
    
- Campvia AI
    
- Work & Projects
    

Secondary navigation:

- Notifications
    
- Settings
    
- Campvia Pro
    
- Help
    

### Mobile Application

Bottom navigation:

- Home
    
- Planner
    
- Campus
    
- AI
    
- Profile
    

Classes, assignments, and personal tasks should be available through the relevant main sections.

Use familiar navigation patterns on iOS and Android.

---

## 4. Home Dashboard

The home screen should prioritize information students need immediately.

### Main Components

**Today's Overview**

- Current date
    
- Next class
    
- Important deadlines
    
- Upcoming appointments
    

**Today's Timeline**

- Class meetings
    
- Study sessions
    
- Work shifts
    
- Personal events
    

**Assignments**

- Due today
    
- Due tomorrow
    
- Upcoming this week
    
- Overdue
    

**Campvia AI**

- Suggested study sessions
    
- Workload warnings
    
- Planning recommendations
    

**Campus**

- Relevant university events
    
- News highlights
    
- Opportunities
    

### Quick Actions

- Add task
    
- Add assignment
    
- Add class
    
- Create study session
    
- Ask Campvia AI
    

Allow future dashboard customization without making it necessary for initial usability.

---

## 5. Course Search and Class Scheduling

### Course Search Flow

1. Student selects university.
    
2. Student selects academic term.
    
3. Student searches a course code or name.
    
4. Campvia displays matching verified courses.
    
5. Student opens a course.
    
6. Campvia displays available sections.
    
7. Student reviews instructor, meeting time, location, and CRN where available.
    
8. Student selects a section.
    
9. Campvia checks for schedule conflicts.
    
10. Student confirms adding the section.
    
11. Class appears in the weekly timetable.
    

### Schedule Builder

Requirements:

- Visual weekly timetable
    
- Different colors for courses
    
- Section comparison
    
- Conflict detection
    
- Clear time labels
    
- Instructor and classroom details
    
- Multiple meeting patterns
    
- Online and asynchronous classes
    
- Manual course editing
    

Show source freshness and communicate when university schedule information cannot be verified.

Never invent course offerings or section availability.

---

## 6. Assignment Management

### Creating an Assignment

1. Student opens Assignments.
    
2. Student selects Add Assignment.
    
3. Student chooses course or personal category.
    
4. Student enters assignment title.
    
5. Student selects deadline.
    
6. Student adds optional priority, duration, and description.
    
7. Student saves.
    
8. Assignment appears on the calendar and dashboard.
    

### Viewing an Assignment

Display:

- Title
    
- Associated course
    
- Due date
    
- Priority
    
- Status
    
- Notes
    
- Subtasks
    
- Estimated workload
    
- Source, if imported
    

### Completion Flow

Students can mark assignments complete.

Imported Canvas assignments must not be represented as submitted merely because a student marked them complete inside Campvia.

Provide an undo option for accidental completion.

---

## 7. Canvas Calendar Connection

### User Flow

1. Student opens Integrations.
    
2. Student selects Canvas Calendar.
    
3. Campvia explains supported functionality.
    
4. Student enters their Canvas iCal URL.
    
5. Backend securely validates the connection.
    
6. Campvia displays an import preview.
    
7. Student reviews imported events.
    
8. Student confirms the connection.
    
9. Supported assignments appear in the planner.
    
10. Periodic automatic synchronization continues on Campvia Free. It does not depend on Campvia Pro and continues after Pro expiration.
    

### Connection Management

Display:

- Connection status
    
- Last successful sync
    
- Number of imported events
    
- Sync errors
    
- Disconnect button
    
- Relevant limitations
    

If synchronization fails, explain the issue and provide a safe recovery path.

Do not expose stored calendar URLs.

---

## 8. Calendar and Planner Experience

The planner should support:

- Day view
    
- Week view
    
- Month view
    
- Agenda view
    
- Category filtering
    
- Quick event creation
    
- Event editing
    
- Deadline highlighting
    
- Study sessions
    
- Work schedules
    
- Saved campus events
    

### Scheduling Conflicts

If two commitments overlap:

1. Highlight the conflict.
    
2. Identify affected events.
    
3. Explain the overlap.
    
4. Offer appropriate alternatives.
    
5. Let the student choose how to proceed.
    

Do not silently move fixed class meeting times.

---

## 9. Campvia AI Experience

### Main AI Screen

Include:

- Conversational interface
    
- Suggested prompts
    
- Relevant schedule context
    
- Planning history
    
- Clear AI usage indicators
    

### Example Flow: Plan My Week

1. Student requests a weekly plan.
    
2. Campvia reads authorized schedule and assignment data.
    
3. Backend verifies AI usage allowance.
    
4. AI generates a suggested plan.
    
5. Student sees proposed study blocks.
    
6. Student reviews and adjusts the plan.
    
7. Student confirms.
    
8. Approved blocks are added to their calendar.
    

### Core AI Actions

- Plan today
    
- Plan my week
    
- Prioritize assignments
    
- Break down projects
    
- Find free time
    
- Prepare for exams
    
- Explain workload conflicts
    

AI suggestions must distinguish verified deadlines from estimated durations and recommendations.

---

## 10. Campus Discovery Experience

### Campus Feed

Display:

- Upcoming events
    
- Featured university activities
    
- Student organization events
    
- Career fairs
    
- Sports
    
- Local activities
    
- Campus news
    

### Event Details

Include:

- Event name
    
- Date and time
    
- Location
    
- Organizer
    
- Description
    
- Official source
    
- Save event
    
- Add to planner
    
- Share link
    

Clearly indicate canceled events and outdated information when known.

### Personalization

Students can follow categories and express preferences.

Sponsored events must be clearly labeled and should not interfere with academic workflows.

---

## 11. Work and Project Organization

### Work Schedule

Students can:

- Add shifts
    
- Set recurring availability
    
- Track upcoming workdays
    
- Identify class conflicts
    
- Include work hours in AI planning
    

### Project Management

Support:

- Projects
    
- Tasks
    
- Deadlines
    
- Progress tracking
    
- Checklists
    
- Milestones
    
- Notes
    

More advanced collaboration may be introduced after the initial release.

---

## 12. Campvia Pro Experience

### Upgrade Flow

1. Student selects a premium feature.
    
2. Campvia explains the benefit.
    
3. Display monthly and annual prices.
    
4. Explain trial eligibility and billing terms.
    
5. Student selects a payment option.
    
6. Complete payment through the appropriate platform-compliant flow.
    
7. Backend verifies the transaction.
    
8. Campvia updates premium entitlements.
    
9. Student gains access.
    

### Subscription Management

Students must be able to:

- View subscription status
    
- Review pricing
    
- Manage billing
    
- Cancel renewal
    
- Understand expiration dates
    
- Restore eligible purchases
    

Losing Pro must not delete existing personal assignments.

Losing Pro must not disconnect the student's Canvas feed or stop basic periodic Canvas synchronization.

---

## 13. Settings and Account Management

Settings should include:

- Profile
    
- University
    
- Academic term
    
- Theme
    
- Notifications
    
- Privacy
    
- Connected calendars
    
- Subscription
    
- Account security
    
- Data export
    
- Account deletion
    
- Help and support
    

Sensitive actions should require appropriate authentication and confirmation.

---

## 14. Notifications

Students should receive relevant alerts for:

- Upcoming assignments
    
- Exams
    
- Classes
    
- Study sessions
    
- Changed deadlines
    
- Saved events
    

### Notification Controls

Support:

- Category preferences
    
- Quiet hours
    
- Reminder timing
    
- Push notification permissions
    
- Duplicate notification prevention
    

Avoid excessive alerts that cause notification fatigue.

---

## 15. Important UI States

Every major screen must support:

**Loading**

- Skeletons or appropriate progress indicators
    

**Empty**

- Clear explanation and next action
    

**Success**

- Visible confirmation of completed actions
    

**Error**

- Understandable explanation and recovery options
    

**Offline**

- Communicate unavailable operations and preserve safe local work when supported
    

**Unsupported**

- Explain unavailable university integrations without blocking manual entry
    

**Premium Locked**

- Clearly describe the premium feature and available upgrade options
    

No interface should falsely represent incomplete functionality as working.

---

## 16. Accessibility

Required:

- Keyboard navigation on web
    
- Screen-reader labels
    
- Accessible contrast
    
- Touch-friendly targets
    
- Scalable text
    
- Reduced-motion support
    
- Clear validation errors
    
- Alternative indicators beyond color alone
    

---

## 17. Critical User Journeys to Test

- New student creates an account
    
- Student selects Texas Tech
    
- Student adds a course
    
- Student selects a valid section
    
- Student views weekly timetable
    
- Student creates an assignment
    
- Student marks work complete
    
- Student connects a Canvas feed
    
- Student reviews imported assignments
    
- Student generates an AI study plan
    
- Student saves a campus event
    
- Student adds a work shift
    
- Student upgrades to Campvia Pro
    
- Student cancels a subscription
    
- Student switches between website and mobile
    
- Student deletes their account
    

All critical journeys require appropriate testing before launch.

---

**Experience Goal:** Students should feel that Campvia understands their schedules and helps organize their lives without adding unnecessary work.