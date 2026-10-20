# Campvia | Design System

**Version:** 1.0 Draft  
**Status:** Proposed, awaiting visual approval  
**Related:** [[Campvia HQ]] | [[Brand Identity]] | [[Technical Architecture]]

## 1. Design Philosophy

Campvia should combine the refinement of premium productivity software with the simplicity and personality of a modern college application.

The interface must be:

- Clean and recognizable
    
- Modern without being unnecessarily complicated
    
- Friendly without feeling childish
    
- Fast, responsive, and accessible
    
- Consistent across desktop, iOS, and Android
    
- Focused on helping students accomplish actual tasks
    

The visual identity must be original and distinctive.

## 2. Proposed Brand Colors

### Primary Palette

|Token|Color|Hex|
|---|---|---|
|Primary|Electric Indigo|#5147E5|
|Primary Hover|Deep Indigo|#4338CA|
|Secondary|Soft Violet|#8A80FF|
|Accent|Fresh Mint|#19B99A|
|Dark Background|Midnight|#101525|
|Light Background|Cool White|#F7F8FC|

These colors are proposed and require approval before being treated as final brand assets.

### Light Theme

- Background: #F7F8FC
    
- Surface: #FFFFFF
    
- Primary Text: #182033
    
- Secondary Text: #596780
    
- Border: #E2E7F0
    
- Primary Button: #5147E5
    

### Dark Theme

- Background: #101525
    
- Surface: #1A2032
    
- Elevated Surface: #242B40
    
- Primary Text: #F7F9FC
    
- Secondary Text: #B4BED0
    
- Border: #354059
    
- Accent: #8A80FF
    

All text, controls, and status colors must meet appropriate WCAG contrast requirements. Adjust proposed colors where necessary.

## 3. Typography

### Primary Font: Inter

Use Inter for:

- App navigation
    
- Calendar labels
    
- Assignments
    
- Form inputs
    
- Buttons
    
- Tables
    
- Body text
    

### Display Font: Plus Jakarta Sans

Consider Plus Jakarta Sans for:

- Marketing headlines
    
- Major dashboard headings
    
- Onboarding screens
    
- Promotional materials
    

Font licensing and platform availability must be verified.

### Typography Scale

- Display: 40-48px
    
- Page Title: 28-32px
    
- Section Heading: 20-24px
    
- Card Heading: 16-18px
    
- Body: 14-16px
    
- Small Text: 12-14px
    

Maintain readable sizing and appropriate dynamic text scaling on mobile.

## 4. Layout and Spacing

Use a consistent spacing scale:

- 4px: Micro spacing
    
- 8px: Compact spacing
    
- 12px: Small component spacing
    
- 16px: Standard spacing
    
- 24px: Section spacing
    
- 32px: Large section spacing
    
- 48px+: Major layout spacing
    

### Border Radius

- Small: 8px
    
- Medium: 12px
    
- Large: 16px
    
- Extra Large: 24px
    
- Pill: Fully rounded
    

Use subtle borders and shadows rather than excessive decoration.

## 5. Core Components

Build a reusable component system containing:

- Buttons
    
- Icon buttons
    
- Text inputs
    
- Search inputs
    
- Dropdowns
    
- Tabs
    
- Cards
    
- Modals
    
- Dialogs
    
- Navigation menus
    
- Date and time pickers
    
- Course selection cards
    
- Calendar events
    
- Assignment cards
    
- Progress indicators
    
- Notification banners
    
- Empty states
    
- Loading skeletons
    
- Tooltips
    
- Subscription cards
    
- Confirmation dialogs
    

Components must support appropriate hover, focus, loading, disabled, error, and success states.

## 6. Desktop Navigation

Use a clean collapsible sidebar.

### Proposed Main Navigation

1. Home
    
2. Planner
    
3. My Classes
    
4. Assignments
    
5. Campus
    
6. Campvia AI
    
7. Work & Projects
    

### Secondary Navigation

- Notifications
    
- University Settings
    
- Account Settings
    
- Campvia Pro
    
- Help and Support
    

Navigation should remain simple and avoid overwhelming new users.

## 7. Mobile Navigation

Use a native-feeling bottom navigation system.

### Proposed Tabs

- Home
    
- Planner
    
- Campus
    
- AI
    
- Profile
    

Class scheduling, assignments, and work organization can be accessed through the Planner and Home sections.

Prioritize common actions and one-handed usability.

## 8. Home Dashboard

The dashboard should answer:

- What do I need to do today?
    
- When is my next class?
    
- What's due soon?
    
- What's happening on campus?
    

### Proposed Dashboard Components

- Personalized greeting
    
- Next class card
    
- Today's timeline
    
- Assignments due soon
    
- Weekly progress
    
- Upcoming campus events
    
- AI planning suggestions
    
- Quick add button
    

Dashboard sections should prioritize student relevance rather than decorative information.

## 9. Course Schedule Design

The schedule builder should include:

- Searchable course catalog
    
- Course code and instructor search
    
- Section selection
    
- Calendar grid
    
- Color-coded classes
    
- Time conflict warnings
    
- Section comparison
    
- Manual course entry
    
- Clear loading and unavailable-data states
    

Class blocks should be visually distinguishable without relying exclusively on color.

## 10. Calendar Design

Support:

- Day view
    
- Week view
    
- Month view
    
- Agenda view
    
- Desktop drag-and-drop
    
- Touch-friendly mobile interactions
    
- Different event categories
    
- Clear due-date indicators
    
- Current time indicator
    
- Time zone awareness
    

Suggested calendar categories:

- Classes
    
- Assignments
    
- Exams
    
- Study Sessions
    
- Work
    
- Personal
    
- Campus Events
    

Students should be able to customize category colors.

## 11. Campvia AI Design

AI should feel like part of the application, not a disconnected chatbot.

### Visual Features

- Dedicated assistant interface
    
- Contextual planning suggestions
    
- Suggested study blocks
    
- AI-generated daily plans
    
- Calendar preview before changes
    
- Confirmation and undo controls
    
- Clear indication when AI is generating content
    

Never represent AI guesses as verified student data.

## 12. Campus Discovery Design

Create a modern event-discovery interface.

### Features

- Featured campus events
    
- Upcoming events
    
- Event categories
    
- Event details
    
- Save event
    
- Add to calendar
    
- University and local news
    
- Personalized recommendations
    

Use verified event imagery when available.

Sponsored events must be clearly labeled.

## 13. Campvia Pro Design

Campvia Pro should feel valuable without making the free experience annoying.

### Guidelines

- Clearly communicate Pro benefits.
    
- Display pricing transparently.
    
- Avoid misleading countdowns.
    
- Never disguise paid features as free.
    
- Preserve existing user data after subscription expiration.
    
- Provide simple billing and cancellation controls.
    
- Show subscription status accurately.
    

Premium prompts should appear when relevant, not constantly interrupt students.

## 14. Responsive Design

### Desktop

- Full sidebar
    
- Multi-column dashboard
    
- Detailed weekly calendar
    
- Larger course comparison interface
    

### Tablet

- Adaptive sidebar
    
- Flexible content grid
    
- Touch-friendly scheduling
    

### Mobile

- Bottom navigation
    
- Single-column content
    
- Compact calendar interface
    
- Easy task creation
    
- Native-feeling interactions
    

The experience should remain functional at different screen sizes.

## 15. Animation and Interaction

Use subtle, purposeful animations.

Examples:

- Smooth navigation transitions
    
- Card expansion
    
- Modal appearance
    
- Calendar interactions
    
- Task completion feedback
    
- Loading transitions
    

Respect reduced-motion preferences.

Avoid animations that delay important user actions.

## 16. Accessibility

- Accessible color contrast
    
- Screen reader support
    
- Keyboard navigation
    
- Visible focus indicators
    
- Proper semantic labels
    
- Scalable text
    
- Touch-friendly targets
    
- Reduced-motion support
    
- Errors explained in understandable language
    

The core application must remain usable without animations.

## 17. Development Standards

- Centralized design tokens
    
- Reusable components
    
- Consistent icon library
    
- Shared visual identity across platforms
    
- Platform-specific components where needed
    
- No hardcoded design values scattered throughout the app
    
- No unfinished fake controls
    
- No inaccessible decorative interfaces
    
- No inconsistent navigation patterns
    

## 18. Design Approval Checklist

- Approve primary color palette
    
- Approve typography
    
- Design Campvia logo
    
- Design app icon
    
- Approve desktop navigation
    
- Approve mobile navigation
    
- Design main dashboard
    
- Design course timetable
    
- Design assignment planner
    
- Design campus discovery
    
- Design Campvia AI interface
    
- Test light and dark themes
    
- Review accessibility
    

---

**Design Goal:** Campvia should look like a premium app students would choose to use, not another university portal they're forced to use.