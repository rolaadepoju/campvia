# Campvia | Market, Pricing & AI Cost Research

**Status:** Initial financial planning  
**Last Reviewed:** October 19, 2026  
**Initial Market:** Texas Tech University  
**Product:** Campvia

**Related:** [[Campvia HQ]] | [[Product Vision]] | [[Feature Specification]] | [[Competitor Analysis]] | [[Technical Architecture]]

---

## 1. Business Objective

Campvia must become a financially sustainable college productivity platform without making the free experience frustrating or unusable.

Our business model should prioritize:

- Recurring subscription revenue.
    
- Strong student retention.
    
- Sustainable AI operating costs.
    
- Low infrastructure overhead.
    
- Transparent premium features.
    
- Affordable student pricing.
    
- Long-term expansion across universities.
    

The goal is not simply to attract registrations. Campvia needs students who consistently use the product and believe its premium features are worth paying for.

## 2. Proposed Subscription Tiers

### Campvia Free

The free plan must provide a genuinely useful college organizer.

**Included:**

- University selection.
    
- Course and section search at supported colleges.
    
- Class schedule builder.
    
- Manual assignment tracking.
    
- Personal task organization.
    
- Weekly and monthly calendar views.
    
- One Canvas calendar feed connection.
    
- Basic periodic Canvas synchronization.
    
- Basic assignment reminders.
    
- Campus events and local news.
    
- GPA calculator.
    
- Limited AI planning.
    

Students must be able to use Campvia throughout college without purchasing Pro.

### Campvia Pro

**Proposed price:**

- $4.99 per month.
    
- $34.99 per year.
    

**Premium features:**

- Advanced AI scheduling.
    
- Automatic study-plan generation.
    
- Intelligent workload optimization.
    
- Adaptive rescheduling.
    
- Enhanced deadline-change notifications.
    
- Advanced calendar integration.
    
- Personalized academic productivity analytics.
    
- Additional planning automation.
    
- Higher AI usage allowances.
    
- Premium customization.
    

No feature should be advertised as unlimited unless the underlying costs and infrastructure genuinely support that commitment.

### Subscription Trial

Potential introductory trial:

- Seven days of Campvia Pro.
    
- Clear billing disclosures.
    
- Visible trial expiration.
    
- Easy cancellation.
    
- No loss of existing personal data after expiration.
    

Trial availability, eligibility, and payment requirements must be finalized before launch.

## 3. Competitive Pricing Position

Major competitors already offer useful scheduling and academic organization features.

Campvia should not rely on charging for basic assignments or course scheduling.

Our proposed premium value is the combination of:

1. Intelligent study planning.
    
2. Workload forecasting.
    
3. Academic and personal calendar coordination.
    
4. Context-aware time management.
    
5. Personalized planning automation.
    

A student should be able to explain Campvia Pro's value in one sentence:

**"Campvia automatically figures out when I should work on everything."**

## 4. Current Infrastructure Pricing

The following are publicly advertised starting prices, not guaranteed total operating costs.

|Service|Starting Price|Purpose|
|---|---|---|
|Vercel Pro|$20/month|Production website hosting|
|Supabase Pro|$25/month|Database and backend services|
|Clerk Hobby|Free within limits|Authentication|
|Stripe|Transaction-based|Web payments|
|RevenueCat|Free within tracked revenue threshold|Potential mobile subscription management|
|AI API|Usage-based|Campvia AI|
|Background workers|To be determined|Canvas and campus-data synchronization|
|Notifications and email|Usage-based or tiered|Student communications|

Additional costs may include:

- Domain registration.
    
- Mobile developer accounts.
    
- Email delivery.
    
- Push notification infrastructure.
    
- File storage.
    
- Network bandwidth.
    
- Monitoring and error tracking.
    
- Data ingestion.
    
- Analytics.
    
- Security services.
    
- Taxes and payment disputes.
    

### Budget Principle

Use free development plans where appropriate, but budget for commercial production plans before accepting paying users.

Do not assume Vercel Hobby is appropriate for a commercial production application.

## 5. Payment Processing Economics

Stripe's published standard US online card rate is 2.9% plus $0.30 per successful domestic card transaction.

### Monthly Subscription Example

**Subscription price:** $4.99

- Processing percentage: approximately $0.14.
    
- Fixed transaction fee: $0.30.
    
- Estimated amount remaining: $4.55.
    

This is before taxes, infrastructure, refunds, support, and AI costs.

### Annual Subscription Example

**Subscription price:** $34.99

- Estimated standard Stripe card fees: $1.31.
    
- Estimated amount remaining: $33.68 annually.
    
- Equivalent monthly revenue after these card fees: approximately $2.81.
    

Annual plans may improve retention and cash flow, but generate lower monthly-equivalent revenue.

### Important Considerations

Actual payment costs depend on:

- Customer region.
    
- Card type.
    
- Payment method.
    
- Billing products used.
    
- Disputes and refunds.
    
- Applicable tax collection.
    
- Mobile purchase rules.
    

Never use the standard web Stripe fee as an estimate for all mobile purchases.

## 6. Illustrative Subscription Revenue

Assume:

- All paying users subscribe monthly.
    
- Price is $4.99.
    
- All payments use the example US Stripe card rate.
    
- No failed payments or refunds.
    
- No annual-plan discounts.
    
- Figures exclude all costs except those processing fees.
    

|Paying Students|Gross Monthly Revenue|After Example Stripe Fees|
|---|---|---|
|25|$124.75|$113.63|
|100|$499.00|$454.53|
|500|$2,495.00|$2,272.65|
|1,000|$4,990.00|$4,545.29|
|5,000|$24,950.00|$22,726.45|

These are hypothetical financial illustrations, not sales forecasts.

Revenue alone does not establish profitability.

## 7. Student Conversion Model

For early planning, test different paid-conversion scenarios.

Example:

**1,000 active students with 3% paid conversion:**

- 30 paying subscribers.
    
- $149.70 monthly gross revenue.
    
- Approximately $136.36 after example Stripe processing fees.
    

If Vercel Pro and Supabase Pro cost a combined $45/month, approximately $91.36 remains before all other expenses.

This demonstrates why free-user costs and AI usage must be controlled.

Actual conversion rates must come from real Campvia usage data.

Do not treat 3% as an established industry benchmark or guaranteed result.

## 8. AI Operating Cost Strategy

Campvia AI must be designed for cost efficiency.

### Critical Distinction

Claude Code is used to develop Campvia.

Campvia AI is the AI functionality students use inside the finished product.

The development assistant's subscription does not automatically pay for unlimited AI API calls made by students.

Campvia requires its own API billing, credentials, usage tracking, and spending controls.

### AI Task Categories

**Low-cost tasks:**

- Basic assignment prioritization.
    
- Short daily summaries.
    
- Task categorization.
    
- Simple schedule recommendations.
    

**Moderate-cost tasks:**

- Weekly planning.
    
- Project breakdowns.
    
- Personalized study recommendations.
    
- Workload analysis.
    

**Potentially expensive tasks:**

- Long conversational histories.
    
- Large context windows.
    
- Repeated full-semester analysis.
    
- Extensive multi-step planning.
    
- Frequent background AI generation.
    

Route tasks to appropriately priced models rather than using the most expensive model for every request.

### AI Cost Formula

Estimate model cost using:

Input tokens × input price per token

plus

Output tokens × output price per token

Also include applicable tool calls, external services, retries, and model-specific pricing.

Prices and usage limits must be checked against the selected model provider's current API documentation.

## 9. Proposed AI Usage Allowances

These are starting hypotheses for testing.

### Free Users

- Limited AI planning requests.
    
- Basic daily schedule suggestions.
    
- Basic assignment prioritization.
    
- Example initial allowance: five AI requests per month.
    

### Pro Users

- Higher AI planning allowances.
    
- Advanced scheduling capabilities.
    
- More detailed project breakdowns.
    
- Example initial allowance: 100 AI requests per month.
    

These allowances are not finalized and should not be embedded permanently into the product specification.

### Requirements

- Measure actual tokens and cost per operation.
    
- Enforce limits on the backend.
    
- Prevent repeated abuse.
    
- Provide understandable usage information.
    
- Apply sensible context limits.
    
- Use caching where appropriate.
    
- Avoid background AI calls when no student benefit exists.
    
- Monitor per-user cost.
    

The appropriate allowance should be determined through controlled testing, not guesswork.

## 10. AI Cost Protection

Implement protections including:

- Per-user usage allowances.
    
- Maximum request sizes.
    
- Output token limits.
    
- Model routing.
    
- Request timeouts.
    
- Retry limits.
    
- Cost monitoring.
    
- Budget alerts.
    
- Provider-level spending controls.
    
- Abuse detection.
    
- Circuit breakers when expenditure exceeds safe thresholds.
    

Campvia must never rely exclusively on frontend restrictions to control AI usage.

### Key Rule

Do not promise unlimited AI usage during initial launch.

## 11. Canvas Synchronization Economics

Campvia will exclusively use student-provided Canvas iCalendar feed URLs.

No Canvas API or OAuth integration will be implemented.

### Operating Cost Factors

- Number of connected students.
    
- Sync frequency.
    
- Calendar file size.
    
- Network transfer.
    
- Worker execution.
    
- Parsing.
    
- Database writes.
    
- Retry traffic.
    

### Example Scale

If 1,000 students each have one feed checked hourly:

- Approximately 24,000 scheduled checks per day.
    
- Approximately 720,000 scheduled checks per 30-day month.
    

This is an illustrative workload, not a provider-approved request rate.

### Optimization Strategy

- Avoid unnecessary repeated processing.
    
- Use safe retry policies.
    
- Apply scheduling jitter.
    
- Rate-limit external requests.
    
- Record successful synchronization timestamps.
    
- Only update changed records.
    
- Prevent duplicated worker execution.
    
- Respect source usage restrictions.
    

Do not use AI to parse calendar files when deterministic software is sufficient.

## 12. Campus Events and News Costs

Campvia should primarily retrieve data from approved university feeds and permitted sources.

AI is used for:

- Categorization.
    
- Short summaries.
    
- Personalized recommendations.
    

### Cost Optimization

- Retrieve source content once for multiple students when licensing permits.
    
- Store verified event records centrally.
    
- Deduplicate events.
    
- Generate shared summaries once.
    
- Cache appropriately.
    
- Avoid AI processing for unchanged content.
    
- Apply freshness and expiration rules.
    

University-specific data should not be retrieved separately for every student's dashboard request.

## 13. Mobile Subscription Economics

Campvia will be available through React Native and Expo on supported mobile platforms.

The web application will use Stripe.

Mobile subscriptions must follow the applicable requirements of:

- Apple App Store.
    
- Google Play.
    
- Relevant regional payment policies.
    

Mobile transactions may involve store commissions, alternative billing fees, payment processor charges, and subscription-management costs.

The specific implementation must be verified against current storefront rules.

### Shared Entitlements

Students should have one consistent Campvia account.

A valid subscription should unlock the correct features across supported platforms, subject to platform rules.

Prevent accidental duplicate subscriptions where practical.

Use verified billing events, not frontend claims, to grant access.

## 14. Additional Revenue Opportunities

Subscriptions should be the primary business model.

Secondary opportunities may include:

### Sponsored Campus Events

Approved organizers could pay to promote events in the discovery feed.

Sponsored content must be clearly labeled.

### Local Business Advertising

Relevant student-oriented businesses could purchase limited promotional placements.

Do not place disruptive advertisements inside critical assignment and deadline workflows.

### Affiliate Partnerships

Potential partnerships involving legitimate student services and relevant products.

Disclose affiliate relationships.

### University Partnerships

Long-term opportunities for institution-supported subscriptions, student organization packages, or sponsored student resources.

Institutional sales must be investigated separately.

### Privacy Principle

Do not sell sensitive student academic information or private planner data to advertisers.

## 15. Key Business Metrics

### Student Acquisition

- Registrations.
    
- Acquisition source.
    
- Cost per acquired student.
    
- University distribution.
    

### Student Activation

- Completed onboarding.
    
- First class added.
    
- First assignment added.
    
- Canvas feed connected.
    
- First weekly plan generated.
    

### Retention

- Weekly active users.
    
- Returning users.
    
- Planner interactions.
    
- Assignment tracking frequency.
    
- Academic-term retention.
    

### Premium

- Trial starts.
    
- Trial-to-paid conversion.
    
- Paid conversion.
    
- Monthly recurring revenue.
    
- Annual recurring revenue.
    
- Subscriber churn.
    
- Average revenue per paying user.
    

### Operating Costs

- AI cost per user.
    
- Average model cost per AI request.
    
- Canvas sync cost per connected student.
    
- Database and storage costs.
    
- Hosting expenses.
    
- Email and notification costs.
    
- Refund and payment fees.
    

Track privacy-conscious aggregate analytics rather than unnecessary student-level behavioral details.

## 16. Financial Validation Before Launch

Required research:

- Validate students' willingness to pay.
    
- Test pricing at $3.99, $4.99, and $5.99 where appropriate.
    
- Estimate real AI cost per active user.
    
- Measure Canvas synchronization costs.
    
- Establish monthly infrastructure budgets.
    
- Validate mobile subscription fee assumptions.
    
- Test free-to-paid conversion.
    
- Establish AI and infrastructure spending alerts.
    
- Document refund policy.
    
- Review applicable taxes.
    
- Define support costs.
    
- Establish a minimum contribution-margin target.
    

## 17. Pricing and Product Decisions Still Open

- Confirm monthly Pro price.
    
- Confirm annual Pro price.
    
- Confirm trial duration.
    
- Set final Free AI allowance.
    
- Set final Pro AI allowance.
    
- Determine Canvas sync intervals.
    
- Validate premium scheduling value.
    
- Select production AI model providers.
    
- Select durable background-worker infrastructure.
    
- Finalize mobile subscription provider.
    
- Define additional paid features.
    
- Determine introductory discounts.
    

Claude must not treat proposed values as finalized commercial decisions.

## 18. Official Pricing Sources

**Stripe:**  
[https://stripe.com/pricing](https://stripe.com/pricing)

**Supabase:**  
[https://supabase.com/pricing](https://supabase.com/pricing)

**Vercel:**  
[https://vercel.com/pricing](https://vercel.com/pricing)

**Clerk:**  
[https://clerk.com/pricing](https://clerk.com/pricing)

**RevenueCat:**  
[https://www.revenuecat.com/pricing](https://www.revenuecat.com/pricing)

**OpenAI API:**  
[https://platform.openai.com/pricing](https://platform.openai.com/pricing)

**Anthropic API:**  
[https://platform.claude.com/docs/en/about-claude/pricing](https://platform.claude.com/docs/en/about-claude/pricing)

**Google Play service fees:**  
[https://support.google.com/googleplay/android-developer/answer/112622](https://support.google.com/googleplay/android-developer/answer/112622)

Prices and policies may change. Reverify before making purchasing decisions.

---

## 19. Financial Operating Principle

**Campvia must deliver enough value for students to want to pay while maintaining predictable costs and a useful free experience.**

Prioritize:

1. Student trust.
    
2. Product usefulness.
    
3. Strong retention.
    
4. Sustainable unit economics.
    
5. Responsible AI usage.
    
6. Long-term profitability.
    

**Status:** Research and projections only. No paying students, revenue, or production expenditure has been established by this document.

**Campvia: Your college life, figured out.**