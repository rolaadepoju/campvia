# Campvia | Competitor Analysis

**Status:** Initial market research  
**Research Date:** October 19, 2026  
**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Feature Specification]] | [[University Data Sources]]

---

## 1. Research Objective

Understand existing college productivity applications, identify underserved student needs, and establish how Campvia can compete.

Campvia must provide meaningful improvements over established products, not simply reproduce their features.

Competitor capabilities and pricing must be reverified before major product and monetization decisions.

## 2. Primary Competitors

### Coursicle

**Website:** [https://www.coursicle.com/](https://www.coursicle.com/)

**Focus:** University course scheduling, academic planning, LMS synchronization, registration assistance.

**Notable Features:**

- University course and section search
    
- Visual semester scheduling
    
- Schedule conflict detection
    
- Canvas and other LMS assignment synchronization
    
- Syllabus uploading
    
- Professor reviews
    
- Course seat availability alerts
    
- Assignment and exam reminders
    
- Website and mobile applications
    

**Monetization:**  
Core scheduling, LMS syncing, and syllabus uploads are free. Premium adds capabilities including unlimited seat alerts, extra schedule backups, unlimited custom tasks, widgets, and customization.

**Strengths:**

- Established university scheduling product
    
- Strong academic integration capabilities
    
- Useful free plan
    
- Low-friction onboarding
    

**Opportunity for Campvia:**

Build a broader university life platform incorporating personal responsibilities, work schedules, verified campus discovery, and intelligent time management.

Do not assume Canvas syncing alone creates competitive advantage.

### MyStudyLife

**Website:** [https://mystudylife.com/](https://mystudylife.com/)

**Focus:** Academic organization and AI-assisted planning.

**Notable Features:**

- Class schedules
    
- Homework tracking
    
- Exams and grades
    
- Academic calendars
    
- Reminders
    
- Web and mobile support
    
- Scout AI assistant
    
- AI-powered weekly and revision planning
    
- Calendar syncing and activities on premium
    

**Pricing observed:**

- Free plan
    
- Premium: $6.99/month or $39.99/year
    

**Strengths:**

- Established international user base
    
- Accessible academic planner
    
- AI planning capabilities
    
- Cross-device support
    

**Opportunity for Campvia:**

Integrate verified university course sections and local campus intelligence directly into an AI-assisted academic and personal planner.

AI planning is not itself a unique feature.

### Shovel

**Website:** [https://shovelapp.io/](https://shovelapp.io/)

**Focus:** Time management and workload forecasting.

**Notable Features:**

- Syllabus imports
    
- LMS syncing
    
- Task time blocking
    
- Study scheduling
    
- Workload forecasting
    
- Cushion system for identifying insufficient available study time
    

**Monetization:** Subscription with a free trial. Verify current prices before establishing Campvia's final pricing.

**Strengths:**

- Practical workload management
    
- Time-budgeting focus
    
- Identifies scheduling pressure before deadlines
    

**Opportunity for Campvia:**

Combine workload forecasting with official university schedules, campus discovery, work commitments, and a simpler daily planning experience.

### Saturn

**Website:** [https://www.joinsaturn.com/](https://www.joinsaturn.com/)

**Focus:** Social scheduling and shared calendars.

**Notable Features:**

- Personal schedules
    
- Shared calendars
    
- Friend availability
    
- Social planning
    
- Calendar integrations
    
- Student-oriented scheduling features
    

**Strengths:**

- Strong social scheduling concept
    
- Collaborative calendar features
    
- Student-friendly experience
    

**Opportunity for Campvia:**

Support campus discovery and student life while providing deeper academic scheduling and task management.

Social features should be introduced only when privacy and product value are clear.

## 3. Competitive Feature Comparison

|Feature|Coursicle|MyStudyLife|Shovel|Campvia Goal|
|---|---|---|---|---|
|Course section search|Yes|Not core focus|Not core focus|Yes|
|Academic planner|Yes|Yes|Yes|Yes|
|LMS integration|Yes|Limited relative to Coursicle|Yes|Canvas iCal initially|
|AI study planning|Not established as core feature|Yes|Workload-focused tools|Yes|
|Workload forecasting|Not core focus|Some planning|Yes|Planned|
|Campus event discovery|Not established as core feature|Not core focus|Not core focus|Planned|
|Local campus news|Not core focus|Not core focus|Not core focus|Planned|
|Personal/work scheduling|Some calendar support|Premium activities|Time blocking|Planned|
|Cross-platform experience|Yes|Yes|Verify platforms|Planned|

These descriptions are high-level research observations, not exhaustive feature audits.

Campvia's column describes intended functionality, not currently implemented features.

## 4. Campvia's Proposed Differentiation

Campvia should compete on the combination of:

**1. Academic Intelligence**

Reliable course scheduling, assignments, deadlines, and academic planning.

**2. Personal Time Management**

Classes, work shifts, study sessions, appointments, and responsibilities in one calendar.

**3. Campus Awareness**

Verified university announcements, events, career fairs, organizations, and local opportunities.

**4. Context-Aware AI**

AI that understands available time, academic responsibilities, and student preferences.

**5. One Connected Experience**

Consistent accounts and data across the website and mobile applications.

The competitive advantage must come from how well these capabilities work together, not simply the number of features.

## 5. Revised Monetization Hypothesis

### Campvia Free

Proposed free features:

- University selection
    
- Basic class schedule builder
    
- Course section search at supported schools
    
- Unlimited manual assignments and tasks
    
- Basic planner
    
- Basic Canvas calendar importing and periodic syncing
    
- Campus events and news
    
- Basic reminders
    
- Limited AI features
    

### Campvia Pro

Potential premium features:

- Advanced AI scheduling
    
- Adaptive workload optimization
    
- Intelligent rescheduling
    
- Enhanced calendar integrations
    
- Personalized study forecasts
    
- Advanced productivity analytics
    
- Higher AI usage limits
    
- Premium planning automations
    

**Initial proposed pricing:**

- $4.99/month
    
- $34.99/year
    

This is a hypothesis, not validated willingness to pay.

### Important Strategic Change

**Status: APPROVED by the product owner (October 19, 2026). This is no longer a pending monetization decision.**

Campvia Free includes one student-provided Canvas iCalendar feed connection, basic Canvas assignment and event importing, and periodic automatic synchronization. Basic Canvas syncing is never gated behind Campvia Pro and continues after Pro expiration.

Advanced AI planning and premium automation belong to Campvia Pro.

The Master Feature Specification, Product Vision, Technical Architecture, Development Roadmap, root `CLAUDE.md`, and `PROJECT_STATE.md` reflect this approved decision. Those documents take precedence over this research note.

#### Historical Research Context

Originally, automatic Canvas synchronization was planned as a primarily paid feature.

Because Coursicle offers LMS syncing for free, the research recommended providing basic Canvas synchronization for free while keeping advanced automation premium. The product owner subsequently approved that recommendation as described above.

## 6. Launch Positioning

**Product:** Campvia

**Tagline:** Your college life, figured out.

**Proposed Positioning:**

Campvia is an intelligent college life platform that brings academics, work, personal planning, and campus discovery together.

**Primary Audience:** University students.

**Initial Market:** Texas Tech University.

**Primary Value Proposition:**

Know what you need to do, when you have time to do it, and what's happening around your campus.

## 7. Competitive Risks

- Established products already offer major features for free.
    
- University course data may be difficult to license or retrieve reliably.
    
- AI API costs could exceed subscription revenue.
    
- Supporting too many universities too early may reduce quality.
    
- Students may resist another subscription.
    
- A feature-heavy interface may overwhelm users.
    
- Campus discovery requires continuous source maintenance.
    
- Existing calendar and AI products may adopt similar features.
    

## 8. Market Validation Plan

Before public launch:

- Interview 15–25 university students.
    
- Test the course schedule builder with real students.
    
- Learn which current tools students use.
    
- Identify the biggest problems with those tools.
    
- Test Campvia's campus discovery concept.
    
- Test AI scheduling usefulness.
    
- Compare free and premium feature preferences.
    
- Test pricing and willingness to pay.
    
- Measure student retention during beta.
    
- Measure willingness to recommend Campvia.
    
- Revise features based on observed student behavior.
    

Do not treat positive interview comments as proof of willingness to pay.

## 9. Key Product Questions

1. Will students use an app that combines academic and personal planning?
    
2. Do verified campus events meaningfully improve retention?
    
3. Does AI scheduling provide more value than basic reminders?
    
4. How often do students actually need automatic rescheduling?
    
5. Can Campvia provide enough value at $4.99/month?
    
6. Which features drive daily or weekly active usage?
    
7. Can campus-specific features support expansion to other universities?
    

## 10. Sources for Continued Research

- Coursicle: [https://www.coursicle.com/blog/is-coursicle-free/](https://www.coursicle.com/blog/is-coursicle-free/)
    
- MyStudyLife: [https://mystudylife.com/msl-plus/](https://mystudylife.com/msl-plus/)
    
- Shovel: [https://shovelapp.io/](https://shovelapp.io/)
    
- Shovel Pricing: [https://shovelapp.io/pricing/](https://shovelapp.io/pricing/)
    
- Saturn: [https://apps.apple.com/us/app/saturn-calendar/id1454483188](https://apps.apple.com/us/app/saturn-calendar/id1454483188)
    

These are primarily company-provided materials and should be supplemented with independent testing and student feedback.

---

**Strategic Goal:** Campvia should win by making the entire college experience easier to navigate, not by charging students for features they can already get free elsewhere.