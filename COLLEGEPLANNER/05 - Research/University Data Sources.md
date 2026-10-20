# Campvia | University Data Sources

**Status:** Initial research  
**Last reviewed:** October 19, 2026  
**Initial University:** Texas Tech University  
**Related:** [[Campvia HQ]] | [[Technical Architecture]] | [[Feature Specification]]

---

## 1. Purpose

Campvia must provide accurate, university-specific information without requiring students to manually research every class, deadline, event, and campus activity.

This document tracks potential data sources, technical integration requirements, reliability, and permission status.

**Critical rule:** A publicly accessible webpage does not automatically grant permission for commercial scraping, data redistribution, or automated API access.

## 2. Initial University: Texas Tech

- University: Texas Tech University
    
- Location: Lubbock, Texas
    
- Time zone: America/Chicago
    
- Initial audience: TTU students
    
- Integration status: Research
    
- Official website: [https://www.ttu.edu/](https://www.ttu.edu/)
    

TTU is the first university we will support, but the architecture must accommodate additional institutions.

## 3. Verified Public Source Directory

### A. Course Offerings

**Official Source:**  
[https://www.depts.ttu.edu/officialpublications/class_schedule/](https://www.depts.ttu.edu/officialpublications/class_schedule/)

The university provides links to course offerings and registration-related scheduling resources.

Campvia requires:

- Course codes
    
- Course names
    
- Credit hours
    
- Academic terms
    
- Available sections
    
- CRNs
    
- Instructors
    
- Meeting days and times
    
- Buildings and classrooms
    
- Instruction methods
    

**Current findings:**

- Official class scheduling resources exist.
    
- Automated retrieval has not been validated.
    
- Commercial data reuse permission has not been confirmed.
    
- Live registration seat availability has not been verified.
    

**Status:** Research required before implementation.

### B. Course Catalog

**Official Source:**  
[https://www.depts.ttu.edu/officialpublications/](https://www.depts.ttu.edu/officialpublications/)

The university publishes academic catalog information.

Important distinction:

A course appearing in the university catalog does not mean it is offered during the current semester.

Campvia must distinguish:

1. Courses that exist in the university catalog.
    
2. Actual course sections offered for a specific term.
    
3. Sections with verified meeting information.
    
4. Live enrollment availability, if available from an authorized source.
    

Never manufacture missing schedule information.

### C. Academic Calendar

**Official Source:**  
[https://www.depts.ttu.edu/officialpublications/calendar/26-27_cal_detailed.php](https://www.depts.ttu.edu/officialpublications/calendar/26-27_cal_detailed.php)

The academic calendar provides important dates, including:

- Semester start dates
    
- Semester end dates
    
- Registration windows
    
- Add/drop deadlines
    
- Withdrawal deadlines
    
- Academic holidays
    
- Final examination periods
    
- Graduation-related deadlines
    

Requirements:

- Associate every deadline with its academic term.
    
- Handle separate summer and special-session calendars.
    
- Verify revised dates.
    
- Preserve original source information.
    
- Distinguish official dates from student-entered reminders.
    

**Status:** Public source identified; automated ingestion and reuse still require validation.

### D. Campus Events

**Official Source:**  
[https://www.ttu.edu/campus-events/events-calendar/](https://www.ttu.edu/campus-events/events-calendar/)

Potential information:

- Campus events
    
- Student activities
    
- Workshops
    
- Concerts
    
- Career-related activities
    
- University-sponsored events
    

Required fields:

- Event title
    
- Description
    
- Start and end times
    
- Location
    
- Organizer
    
- Category
    
- Official URL
    
- Registration information
    
- Event status
    
- Last verification date
    

**Status:** Official public calendar identified. Supported data-export methods, API access, and reuse permissions need investigation.

### E. Student Organizations

**Official Source:**  
[https://www.depts.ttu.edu/provost/studentlife/student-involvement/find-an-organization.php](https://www.depts.ttu.edu/provost/studentlife/student-involvement/find-an-organization.php)

Texas Tech identifies TechConnect as its student organization discovery platform.

Potential Campvia features:

- Find clubs
    
- Search student organizations
    
- Explore organization categories
    
- Discover meetings and activities
    
- Save favorite organizations
    

Do not access authenticated student organization information without authorization.

**Status:** Official directory identified; automated access not verified.

### F. Student Activities

**Official Source:**  
[https://www.depts.ttu.edu/sub/calendar.php](https://www.depts.ttu.edu/sub/calendar.php)

Potentially useful for:

- Student Union programming
    
- Campus activities
    
- Entertainment
    
- Student events
    
- Social activities
    

**Status:** Public resource identified; structured data availability to be investigated.

### G. Athletics

**Official Source:**  
[https://texastech.com/calendar](https://texastech.com/calendar)

Potential features:

- Upcoming games
    
- Game dates
    
- Sports categories
    
- Home and away events
    
- Athletics calendar integration
    

Verify event feeds, attribution requirements, and permitted usage before importing.

**Status:** Official calendar identified.

## 4. Local Lubbock Discovery

Campvia should eventually surface opportunities beyond university property.

Possible categories:

- Concerts and entertainment
    
- Community festivals
    
- Career networking
    
- Student discounts
    
- Volunteer opportunities
    
- Local activities
    

Requirements:

- Use authorized event sources.
    
- Verify addresses and dates.
    
- Remove expired events.
    
- Respect source licensing.
    
- Clearly distinguish campus events from local events.
    
- Label sponsorships.
    

Do not present local events as university-sponsored unless they actually are.

## 5. University Data Provider Architecture

Each university should have a configurable provider implementing supported capabilities.

Example capabilities:

- Search courses
    
- Retrieve actual course sections
    
- Retrieve academic deadlines
    
- Retrieve campus events
    
- Retrieve organization information
    
- Retrieve news sources
    

Not every university will support every capability.

Provider configuration should track:

- University identifier
    
- Official website
    
- Supported sources
    
- Authentication requirements
    
- Data availability
    
- Permission status
    
- Refresh limits
    
- Last successful update
    
- Known limitations
    

Unsupported capabilities should return clear unavailable states, not fabricated records.

## 6. Data Collection Priority

Preferred order:

1. Official documented APIs with appropriate access.
    
2. University-provided data exports and calendar feeds with permitted reuse.
    
3. Licensed third-party data providers.
    
4. Institution-approved automated collection.
    
5. Manual entry when a reliable integration is unavailable.
    

Public visibility alone does not establish permission to scrape.

Automated collection must respect applicable agreements, access restrictions, and reasonable operational limits.

## 7. Data Quality Requirements

For each imported record, store:

- Original source URL
    
- University ID
    
- External record identifier, if available
    
- Retrieval timestamp
    
- Last successful verification
    
- Data type
    
- Source status
    
- Relevant academic term
    
- Cancellation or removal status when known
    

Implement:

- Deduplication
    
- Date validation
    
- Time zone normalization
    
- Stale data detection
    
- Source failure logging
    
- Safe retries
    
- Rate limiting
    

Never use AI to invent missing dates, classrooms, or instructors.

## 8. Course Search Requirements

For the Coursicle-style schedule builder, prioritize:

1. Course-code search.
    
2. Actual semester-section discovery.
    
3. Instructor information.
    
4. Meeting times.
    
5. Classroom locations.
    
6. Schedule conflict detection.
    
7. Manual-entry fallback.
    

Later features:

- Schedule combination generator
    
- Instructor preferences
    
- Time-of-day preferences
    
- Free-day optimization
    
- Verified seat availability monitoring
    

Seat availability notifications must not be launched without an authorized and sufficiently reliable data source.

## 9. Campus Event Intelligence

AI may be used for:

- Event categorization
    
- Event summaries
    
- Personal relevance ranking
    
- Duplicate detection assistance
    
- Personalized recommendations
    

AI must not determine whether an event exists without verified source information.

Every recommended event should link to an original source where available.

Canceled or expired events should not remain promoted as upcoming.

## 10. Multi-University Expansion

After validating TTU, test the university-provider architecture with other institutions.

Potential pilot universities:

- University of Texas at Austin
    
- Texas A&M University
    
- University of North Texas
    
- University of Houston
    
- University of Texas at Dallas
    

These are expansion candidates, not confirmed integrations.

Each institution requires independent research into data availability, permissions, academic calendar differences, and supported capabilities.

## 11. Research Tasks

- Identify TTU's official course scheduling page.
    
- Identify TTU's academic calendar.
    
- Identify TTU's campus events calendar.
    
- Identify TTU's student organization directory.
    
- Identify TTU's athletics calendar.
    
- Confirm permitted automated access to course-section data.
    
- Investigate official event APIs or feeds.
    
- Verify available fields for section meeting schedules.
    
- Confirm course catalog reuse permissions.
    
- Evaluate source update frequency.
    
- Research third-party university data providers.
    
- Document source-specific failure cases.
    
- Build a provider interface specification.
    
- Validate the first provider with real data.
    
- Test the architecture against a second university.
    

## 12. Research Completion Criteria

A university integration is ready for development only when:

- The source has been identified.
    
- Required fields have been validated.
    
- Access methods have been tested.
    
- Permissions and usage restrictions have been reviewed.
    
- Refresh strategy is documented.
    
- Missing-data handling is defined.
    
- Security risks are addressed.
    

The university may still be supported through manual scheduling if automated data access is unavailable.

---

**Campvia's university intelligence must be accurate, properly sourced, and reliable enough for real students to trust.**