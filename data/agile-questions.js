const agileQuestions = {
    easy: [
        {
            id: 1,
            question: "What is Agile methodology?",
            answer: `## Agile Methodology

Agile is an iterative approach to project management and software development.

**Core Values (Agile Manifesto):**
1. **Individuals and interactions** over processes and tools
2. **Working software** over comprehensive documentation
3. **Customer collaboration** over contract negotiation
4. **Responding to change** over following a plan

**Key Principles:**
- Deliver working software frequently
- Welcome changing requirements
- Business and developers work together
- Build projects around motivated individuals
- Face-to-face communication
- Working software as progress measure
- Sustainable development pace
- Technical excellence
- Simplicity
- Self-organizing teams
- Regular reflection and adjustment

**Agile vs Waterfall:**
| Aspect | Agile | Waterfall |
|--------|-------|-----------|
| Approach | Iterative | Sequential |
| Requirements | Evolving | Fixed upfront |
| Delivery | Incremental | Big bang |
| Feedback | Continuous | End of project |
| Risk | Managed early | Discovered late |

**Agile Frameworks:**
- Scrum
- Kanban
- XP (Extreme Programming)
- Lean`
        },
        {
            id: 2,
            question: "What is Scrum?",
            answer: `## Scrum Framework

Scrum is an Agile framework for managing complex projects.

**Scrum Pillars:**
1. **Transparency**: Everyone sees the same thing
2. **Inspection**: Regular progress checks
3. **Adaptation**: Adjust based on findings

**Scrum Roles:**
- **Product Owner**: Defines what to build, prioritizes backlog
- **Scrum Master**: Facilitates process, removes blockers
- **Development Team**: Self-organizing, cross-functional (3-9 people)

**Scrum Events:**
- **Sprint**: Time-boxed iteration (1-4 weeks)
- **Sprint Planning**: Plan the sprint work
- **Daily Standup**: 15-min daily sync
- **Sprint Review**: Demo completed work
- **Sprint Retrospective**: Team improvement

**Scrum Artifacts:**
- **Product Backlog**: Ordered list of everything needed
- **Sprint Backlog**: Selected items for current sprint
- **Increment**: Sum of completed items (potentially releasable)

**Sprint Cycle:**
\`\`\`
Planning → Development → Review → Retrospective → Next Sprint
    ↑_______________________________________________|
\`\`\`

**Benefits:**
- Predictable delivery
- Fast feedback
- Transparency
- Flexibility
- Team ownership`
        },
        {
            id: 3,
            question: "What happens in a Daily Standup meeting?",
            answer: `## Daily Standup (Daily Scrum)

A short daily meeting for team synchronization.

**Time & Format:**
- **Duration**: 15 minutes maximum
- **When**: Same time, same place daily
- **Who**: Development team (PO/SM optional)
- **Standing**: Encourages brevity

**Three Questions:**
Each team member answers:
1. **What did I do yesterday?**
2. **What will I do today?**
3. **Are there any blockers?**

**Good Example:**
> "Yesterday I completed the login API integration.
> Today I'll work on the password reset feature.
> I'm blocked waiting for design specs for the email template."

**Meeting Rules:**
- ✅ Be on time
- ✅ Keep it brief
- ✅ Focus on sprint goals
- ✅ Note blockers for later discussion
- ❌ No problem-solving during standup
- ❌ No detailed technical discussions
- ❌ No status meetings with managers

**Blockers Follow-up:**
\`\`\`
After standup:
1. Scrum Master gathers blocked members
2. Quick huddle to address issues
3. Escalate if needed
\`\`\`

**Remote Standups:**
- Video call with cameras on
- Async standup bots (Slack/Teams)
- Same questions, same brevity`
        },
        {
            id: 4,
            question: "What is a Sprint in Scrum?",
            answer: `## Sprint

A time-boxed iteration where work is completed.

**Sprint Characteristics:**
- **Duration**: 1-4 weeks (typically 2 weeks)
- **Fixed length**: Consistent throughout project
- **Goal**: Deliver potentially shippable increment
- **No changes**: Scope locked during sprint

**Sprint Timeline:**
\`\`\`
Day 1: Sprint Planning (4-8 hours)
Day 2-9: Development & Daily Standups
Day 10: Sprint Review (2-4 hours)
        Sprint Retrospective (1.5-3 hours)
\`\`\`

**Sprint Planning:**
- **What**: Stories selected from product backlog
- **How**: Tasks broken down, estimated
- **Sprint Goal**: Clear, measurable objective

**During Sprint:**
- Team works on sprint backlog items
- Daily standups for sync
- Scope changes only if sprint goal unchanged
- Team self-manages

**Sprint Review:**
- Demo completed work to stakeholders
- Gather feedback
- Update product backlog

**Sprint Retrospective:**
- What went well?
- What could improve?
- Action items for next sprint

**Sprint Cancellation:**
- Only Product Owner can cancel
- Rare - only if sprint goal becomes obsolete`
        },
        {
            id: 5,
            question: "What is a Product Backlog?",
            answer: `## Product Backlog

An ordered list of everything needed in the product.

**Characteristics:**
- Single source of requirements
- Ordered by priority
- Dynamic - constantly evolving
- Owned by Product Owner
- Visible to all stakeholders

**Backlog Items:**
\`\`\`
1. Features (User Stories)
2. Bug fixes
3. Technical debt
4. Spikes (research/exploration)
5. Enhancements
\`\`\`

**Item Attributes:**
\`\`\`
- ID: Unique identifier
- Title: Brief description
- Description: User story format
- Priority: Order in backlog
- Estimate: Story points or time
- Status: New, Ready, In Progress, Done
- Acceptance Criteria: Definition of done
\`\`\`

**User Story Format:**
\`\`\`
As a [type of user]
I want [some goal]
So that [some reason]

Acceptance Criteria:
- Given [context]
- When [action]
- Then [outcome]
\`\`\`

**Backlog Refinement:**
- Add detail to items
- Estimate complexity
- Split large stories
- Regular grooming sessions (1-2 hrs/week)

**DEEP Backlog:**
- **D**etailed appropriately
- **E**stimated
- **E**mergent
- **P**rioritized`
        },
        {
            id: 6,
            question: "What are User Stories?",
            answer: `## User Stories

Short descriptions of features from user perspective.

**Format:**
\`\`\`
As a [type of user]
I want [some goal]
So that [some reason/benefit]
\`\`\`

**Examples:**
\`\`\`
As a registered user
I want to reset my password via email
So that I can regain access to my account

As a customer
I want to filter products by price
So that I can find items within my budget

As an admin
I want to export user data as CSV
So that I can analyze user trends
\`\`\`

**Acceptance Criteria:**
\`\`\`
Given I am on the login page
When I click "Forgot Password"
And enter my email address
Then I should receive a reset link within 5 minutes
And the link should expire after 24 hours
\`\`\`

**INVEST Criteria:**
- **I**ndependent: Not dependent on other stories
- **N**egotiable: Details can be discussed
- **V**aluable: Delivers business value
- **E**stimable: Team can estimate effort
- **S**mall: Fits in one sprint
- **T**estable: Clear acceptance criteria

**Story Splitting:**
Large stories → Multiple smaller stories
\`\`\`
Epic: User Authentication
├── Story: User Registration
├── Story: User Login
├── Story: Password Reset
└── Story: OAuth Integration
\`\`\``
        },
        {
            id: 7,
            question: "What is a Sprint Retrospective?",
            answer: `## Sprint Retrospective

Team meeting to reflect and improve after each sprint.

**Purpose:**
- Inspect the sprint process
- Identify improvements
- Create action plan
- Build team cohesion

**Timing:**
- End of each sprint
- 1.5-3 hours (for 2-week sprint)
- Before next sprint planning

**Classic Format:**
\`\`\`
1. What went well? ✅
   - Good practices to continue
   
2. What didn't go well? ❌
   - Problems encountered
   
3. What can we improve? 🔄
   - Action items for next sprint
\`\`\`

**Popular Techniques:**

**Start/Stop/Continue:**
\`\`\`
Start: Things to begin doing
Stop: Things to stop doing
Continue: Things working well
\`\`\`

**4Ls:**
\`\`\`
Liked: Positive experiences
Learned: New knowledge gained
Lacked: Missing resources/info
Longed for: Wishes for future
\`\`\`

**Sailboat:**
\`\`\`
Wind (propelling) ← Team → Anchors (slowing)
        ↓                      ↓
    What helps           What hinders
\`\`\`

**Output:**
- 2-3 concrete action items
- Assign ownership
- Review in next retro`
        },
        {
            id: 8,
            question: "What is Kanban?",
            answer: `## Kanban

A visual method for managing work flow.

**Core Principles:**
1. Visualize work
2. Limit Work in Progress (WIP)
3. Manage flow
4. Make policies explicit
5. Implement feedback loops
6. Improve collaboratively

**Kanban Board:**
\`\`\`
|  Backlog  |  To Do  |  In Progress  |  Review  |  Done  |
|-----------|---------|---------------|----------|--------|
|  Story 5  | Story 3 |    Story 1    | Story 2  | Story 0|
|  Story 6  | Story 4 |               |          |        |
|  Story 7  |         |               |          |        |

WIP Limit:     3          2              1
\`\`\`

**WIP Limits:**
- Restrict cards per column
- Prevent overloading
- Expose bottlenecks
- Improve flow

**Key Metrics:**
- **Lead Time**: Request → Delivery
- **Cycle Time**: Work start → Delivery
- **Throughput**: Items completed per period

**Kanban vs Scrum:**
| Aspect | Kanban | Scrum |
|--------|--------|-------|
| Timeboxes | No fixed iterations | Fixed sprints |
| Roles | No prescribed roles | PO, SM, Team |
| Changes | Any time | Sprint boundary |
| Board | Persistent | Reset each sprint |

**When to Use:**
- Support/maintenance work
- Continuous delivery
- Unpredictable workload
- Teams new to Agile`
        },
        {
            id: 9,
            question: "What is story point estimation?",
            answer: `## Story Point Estimation

Relative sizing technique for estimating effort.

**What Story Points Measure:**
- Complexity
- Effort required
- Uncertainty/Risk
- NOT time directly

**Fibonacci Sequence:**
\`\`\`
1, 2, 3, 5, 8, 13, 21, (40, 100)

1-2: Very simple, few hours
3-5: Moderate complexity
8: Complex, some unknowns
13: Very complex
21+: Should be split
\`\`\`

**Planning Poker:**
\`\`\`
1. Product Owner reads story
2. Team discusses briefly
3. Everyone picks a card privately
4. Cards revealed simultaneously
5. High/low estimates explain
6. Re-vote until consensus
\`\`\`

**Reference Story:**
\`\`\`
Pick a well-understood story as "baseline"
Assign it 3 or 5 points
Compare other stories to it

"Is this bigger or smaller than our reference?"
\`\`\`

**T-Shirt Sizing:**
\`\`\`
XS = 1, S = 2, M = 3, L = 5, XL = 8, XXL = 13
\`\`\`

**Common Mistakes:**
- ❌ Converting points to hours
- ❌ Comparing across teams
- ❌ Using for individual performance
- ❌ In equating velocity

**Benefits:**
- Faster estimation
- Team consensus
- Relative is easier than absolute
- Improves over time`
        },
        {
            id: 10,
            question: "What is velocity in Scrum?",
            answer: `## Velocity

The amount of work a team completes in a sprint.

**Calculation:**
\`\`\`
Velocity = Sum of story points completed in sprint

Sprint 1: 21 points completed
Sprint 2: 25 points completed
Sprint 3: 23 points completed
Average Velocity: (21 + 25 + 23) / 3 = 23 points
\`\`\`

**Uses:**
- **Sprint Planning**: How much to commit
- **Release Planning**: When features ship
- **Forecasting**: Project completion estimates

**Burn Charts:**

**Sprint Burndown:**
\`\`\`
Points |*
       | *
       |  *
       |   *
       |    * (actual)
       |     \\
       |      \\
       |       * ← (ideal)
       +----------------
        Days in Sprint
\`\`\`

**Release Burnup:**
\`\`\`
Points |          _____ ← Total Scope
       |      ___/
       |   __/
       | _/  ← Completed
       |/
       +----------------
           Sprints
\`\`\`

**Important Notes:**
- ✅ Use for team planning
- ✅ Track trends over time
- ✅ Account for capacity changes
- ❌ Don't compare between teams
- ❌ Don't use as performance metric
- ❌ Don't inflate estimates

**Stabilization:**
- New teams: 3-4 sprints to stabilize
- Mature teams: ±10% variance`
        }
    ],
    medium: [
        {
            id: 11,
            question: "How do you handle changing requirements in Agile?",
            answer: `## Handling Changing Requirements

**Agile Embraces Change:**
> "Welcome changing requirements, even late in development"
> — Agile Manifesto

**Strategies:**

**1. Product Backlog Management:**
\`\`\`
- New requirements → Add to backlog
- Reprioritize based on value
- Remove obsolete items
- Regular refinement sessions
\`\`\`

**2. Sprint Boundaries:**
\`\`\`
During Sprint:
- Minor clarifications: OK
- Scope changes: Only if goal intact
- Major changes: Next sprint

Between Sprints:
- Full reprioritization allowed
- New sprint = clean slate
\`\`\`

**3. User Story Mapping:**
\`\`\`
Walking Skeleton → MVP → Enhancements
      ↓
[Login] [Search] [Checkout]
   ↓       ↓         ↓
 Basic   Basic     Basic
   ↓       ↓         ↓
Advanced Filters  Payments
\`\`\`

**4. Impact Assessment:**
\`\`\`
When change requested:
1. Understand the "why"
2. Estimate effort
3. Identify trade-offs
4. Product Owner decides
\`\`\`

**Change Management:**
\`\`\`
| Change Type | Action |
|-------------|--------|
| Bug fix | Add to current sprint if critical |
| Enhancement | Add to backlog, prioritize |
| New feature | Backlog, requires planning |
| Scope change | Negotiate, adjust sprint |
\`\`\`

**Communication:**
- Transparent backlog
- Regular stakeholder demos
- Clear decision authority
- Document significant changes`
        },
        {
            id: 12,
            question: "What is Definition of Done (DoD)?",
            answer: `## Definition of Done

A shared understanding of what "complete" means.

**Why DoD Matters:**
- Ensures consistent quality
- Prevents incomplete work
- Creates transparency
- Enables "potentially shippable" increments

**Example DoD:**

**Code:**
\`\`\`
☐ Code written and peer reviewed
☐ Unit tests written (80% coverage)
☐ Integration tests passing
☐ No critical/high bugs
☐ Code follows style guidelines
☐ No security vulnerabilities
\`\`\`

**Documentation:**
\`\`\`
☐ API documentation updated
☐ README updated if needed
☐ Inline comments added
☐ Architectural decisions documented
\`\`\`

**Deployment:**
\`\`\`
☐ Deployed to staging environment
☐ Smoke tests passing
☐ Performance benchmarks met
☐ Rollback plan documented
\`\`\`

**Acceptance:**
\`\`\`
☐ Acceptance criteria verified
☐ Product Owner reviewed
☐ UX/Design approved
☐ Accessibility checked
\`\`\`

**DoD vs Acceptance Criteria:**
| DoD | Acceptance Criteria |
|-----|---------------------|
| Applies to ALL stories | Specific to ONE story |
| Team-defined | PO-defined |
| Quality standards | Functional requirements |

**Evolving DoD:**
- Start basic
- Improve based on issues
- Team agrees on changes
- Review in retrospectives`
        },
        {
            id: 13,
            question: "How do you estimate in Agile and what techniques exist?",
            answer: `## Agile Estimation Techniques

**1. Planning Poker:**
\`\`\`
Process:
1. Story read aloud
2. Questions answered
3. Silent estimate selection
4. Cards revealed
5. Discuss outliers
6. Re-vote until consensus

Values: 0, 1, 2, 3, 5, 8, 13, 21, ?, ☕
\`\`\`

**2. T-Shirt Sizing:**
\`\`\`
XS: Trivial (1 point)
S:  Small (2-3 points)
M:  Medium (5 points)
L:  Large (8 points)
XL: Extra Large (13 points)

Use for quick backlog grooming
\`\`\`

**3. Bucket Estimation:**
\`\`\`
Buckets: 0 | 1 | 2 | 3 | 5 | 8 | 13

1. Reference story placed
2. Team sorts stories into buckets
3. Quick calibration
4. Good for large backlogs
\`\`\`

**4. Affinity Mapping:**
\`\`\`
Small ←────────────────────→ Large
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Story  Story   Story   Story   Story
  A      B       C       D       E

Group similar-sized items together
\`\`\`

**5. Three-Point Estimation:**
\`\`\`
O = Optimistic
M = Most Likely
P = Pessimistic

Estimate = (O + 4M + P) / 6
Standard Deviation = (P - O) / 6
\`\`\`

**Estimation Best Practices:**
- Whole team participates
- Use relative sizing
- Break down large items
- Track accuracy over time
- Don't estimate bugs (fix them)
- Re-estimate if significantly wrong`
        },
        {
            id: 14,
            question: "What is a Sprint Review vs Sprint Retrospective?",
            answer: `## Sprint Review vs Retrospective

**Sprint Review:**

**Purpose**: Inspect the product increment

\`\`\`
Participants: Team + Stakeholders
Duration: 2-4 hours (2-week sprint)
When: End of sprint, before retro

Agenda:
1. Sprint goal review
2. Demo completed work
3. Stakeholder feedback
4. Product backlog discussion
5. Release planning update
\`\`\`

**Focus:**
- WHAT was built
- Does it meet needs?
- What should come next?
- Market/business updates

---

**Sprint Retrospective:**

**Purpose**: Inspect the process

\`\`\`
Participants: Scrum Team only
Duration: 1.5-3 hours (2-week sprint)
When: After Sprint Review

Agenda:
1. Set the stage
2. Gather data
3. Generate insights
4. Decide actions
5. Close retrospective
\`\`\`

**Focus:**
- HOW work was done
- Team dynamics
- Process improvements
- Tools and techniques

---

**Comparison:**
| Aspect | Sprint Review | Retrospective |
|--------|--------------|---------------|
| Focus | Product | Process |
| Attendees | Team + Stakeholders | Team only |
| Output | Backlog updates | Action items |
| Question | What? | How? |
| Tone | Demonstration | Reflection |

**Both Are Essential:**
- Review → Product quality
- Retro → Team improvement`
        },
        {
            id: 15,
            question: "How do you handle technical debt in Agile?",
            answer: `## Managing Technical Debt

**What is Technical Debt:**
\`\`\`
Shortcuts taken that will require future rework:
- Quick fixes instead of proper solutions
- Skipped tests
- Outdated dependencies
- Poor documentation
- Accumulated code smell
\`\`\`

**Tracking Technical Debt:**
\`\`\`
Debt Backlog Items:
[TECH] Refactor user service - 8 points
[TECH] Add missing unit tests - 5 points
[TECH] Upgrade React version - 13 points
[TECH] Fix security warnings - 3 points
\`\`\`

**Strategies:**

**1. Dedicated Capacity:**
\`\`\`
Sprint Allocation:
- 80% feature work
- 20% technical debt

OR

Every 4th sprint = Tech Debt Sprint
\`\`\`

**2. Boy Scout Rule:**
\`\`\`
"Leave code better than you found it"
- Small improvements during features
- Incremental refactoring
- Update tests as you go
\`\`\`

**3. Tech Debt Sprints:**
\`\`\`
When:
- Before major releases
- After large features
- Before new team members

Focus:
- Code cleanup
- Documentation
- Testing gaps
\`\`\`

**Preventing Debt:**
- Clear Definition of Done
- Code reviews
- Continuous integration
- Regular refactoring
- Automated testing

**Communicating to Stakeholders:**
\`\`\`
"Like a loan, tech debt accrues interest.
 If not paid, future features cost more.
 Regular payments keep velocity high."
\`\`\``
        },
        {
            id: 16,
            question: "What is Sprint Planning and how is it conducted?",
            answer: `## Sprint Planning

A collaborative meeting to define sprint work.

**Time:** 4-8 hours (for 2-week sprint)

**Participants:**
- Scrum Master (facilitates)
- Product Owner (clarifies requirements)
- Development Team (commits to work)

**Two Parts:**

**Part 1: What can be done?**
\`\`\`
1. Product Owner presents priorities
2. Review Definition of Done
3. Discuss top backlog items
4. Team asks clarifying questions
5. Create Sprint Goal

Sprint Goal Example:
"Enable users to complete checkout with credit card"
\`\`\`

**Part 2: How will it be done?**
\`\`\`
1. Break stories into tasks
2. Estimate tasks (hours)
3. Identify dependencies
4. Volunteer for tasks
5. Ensure capacity alignment

Task Breakdown:
Story: User Login (5 pts)
├── Create login API endpoint - 4hrs
├── Design login form - 2hrs
├── Implement form validation - 3hrs
├── Add authentication service - 4hrs
├── Write unit tests - 3hrs
└── Integration testing - 2hrs
\`\`\`

**Planning Meeting Flow:**
\`\`\`
[Review velocity] → [Present backlog] → [Discuss items]
        ↓
[Create sprint goal] → [Break into tasks] → [Commit]
\`\`\`

**Output:**
- Sprint Goal
- Sprint Backlog
- Team commitment
- Clear understanding

**Common Pitfalls:**
- ❌ Over-committing
- ❌ Unclear requirements
- ❌ Missing team members
- ❌ Skipping capacity check`
        },
        {
            id: 17,
            question: "What is the role of a Scrum Master?",
            answer: `## Scrum Master Role

A servant-leader helping the team succeed.

**Primary Responsibilities:**

**1. Facilitate Scrum Events:**
\`\`\`
- Sprint Planning
- Daily Standups
- Sprint Reviews
- Retrospectives
- Backlog Refinement
\`\`\`

**2. Remove Impediments:**
\`\`\`
Team Member: "I'm blocked waiting for database access"
Scrum Master: 
1. Document the blocker
2. Escalate to IT immediately
3. Follow up until resolved
4. Find interim solutions
\`\`\`

**3. Coach the Team:**
\`\`\`
- Agile practices
- Self-organization
- Cross-functionality
- Continuous improvement
\`\`\`

**4. Shield the Team:**
\`\`\`
From:
- Scope creep during sprint
- External interruptions
- Unrealistic pressure
- Unnecessary meetings
\`\`\`

**5. Coach the Organization:**
\`\`\`
- Help stakeholders understand Scrum
- Facilitate Agile adoption
- Improve collaboration
- Change management
\`\`\`

**What Scrum Master is NOT:**
| Not This | But This |
|----------|----------|
| Project Manager | Facilitator |
| Boss | Servant-Leader |
| Assigning tasks | Enabling self-organization |
| Reporting status | Ensuring transparency |

**Qualities:**
- Patience
- Active listening
- Conflict resolution
- Empathy
- Knowledge of Agile`
        },
        {
            id: 18,
            question: "What is the role of a Product Owner?",
            answer: `## Product Owner Role

The voice of the customer and value maximizer.

**Primary Responsibilities:**

**1. Manage Product Backlog:**
\`\`\`
- Create and maintain backlog items
- Order by business value
- Ensure clarity of items
- Make items "ready" for sprints
\`\`\`

**2. Define Vision:**
\`\`\`
Product Vision Statement:
"For [target customer]
 Who [need/opportunity]
 Our product is [category]
 That [key benefit]
 Unlike [competitors]
 Our product [differentiation]"
\`\`\`

**3. Stakeholder Management:**
\`\`\`
- Gather requirements
- Communicate roadmap
- Manage expectations
- Report progress
\`\`\`

**4. Acceptance:**
\`\`\`
- Define acceptance criteria
- Review completed work
- Accept or reject increments
- Provide feedback
\`\`\`

**Daily Activities:**
\`\`\`
Morning: Review metrics, stakeholder emails
10:00: Standup attendance
11:00: Backlog refinement prep
14:00: Stakeholder meeting
15:00: Write user stories
16:00: Answer team questions
\`\`\`

**Product Owner Availability:**
\`\`\`
✅ Available for team questions
✅ Direct access, no intermediaries
✅ Empowered to make decisions
✅ Single point of authority
\`\`\`

**Challenges:**
- ❌ Being a proxy, not true PO
- ❌ Not available to team
- ❌ Unable to make decisions
- ❌ Scope creep pressure

**Skills Needed:**
- Domain expertise
- Communication
- Decision making
- Business acumen
- Empathy`
        },
        {
            id: 19,
            question: "How do you handle distributed Agile teams?",
            answer: `## Distributed Agile Teams

**Communication Strategies:**

**1. Overlap Hours:**
\`\`\`
Team A (US): 9am-6pm EST
Team B (India): 6pm-3am EST

Overlap: 9:30am-11am EST
         7pm-8:30pm IST

→ Schedule ceremonies during overlap
\`\`\`

**2. Async Communication:**
\`\`\`
Tools:
- Slack: Quick questions, updates
- Video recordings: Demos, explanations
- Confluence: Documentation
- Jira: Task tracking
- Miro: Collaborative boards
\`\`\`

**3. Standup Adaptations:**
\`\`\`
Option A: Rotating time
- Alternates who has inconvenient time

Option B: Async standup
- Bot collects updates
- Video summary shared

Option C: Overlap standup
- During overlap window
- Keep brief
\`\`\`

**Remote Ceremonies:**

**Sprint Planning:**
\`\`\`
- Prep work sent ahead
- Use collaborative tools (Miro, Figma)
- Record for absent members
- Shorter, more focused
\`\`\`

**Retrospective:**
\`\`\`
- Virtual sticky notes
- Anonymous voting
- Breakout rooms for discussion
- Action items clearly assigned
\`\`\`

**Best Practices:**
\`\`\`
✅ Cameras on when possible
✅ Over-communicate decisions
✅ Document everything
✅ Regular team bonding
✅ Cultural awareness
✅ Clear escalation paths

❌ Don't assume understanding
❌ Don't skip ceremonies
❌ Don't favor one location
\`\`\`

**Tools Stack:**
\`\`\`
Video: Zoom, Teams, Google Meet
Board: Jira, Trello, Azure DevOps
Docs: Confluence, Notion
Chat: Slack, Teams
Whiteboard: Miro, Mural
\`\`\``
        },
        {
            id: 20,
            question: "What are Agile metrics and how do you use them?",
            answer: `## Agile Metrics

**Key Metrics:**

**1. Velocity:**
\`\`\`
Points completed per sprint
Use: Sprint planning, forecasting

Sprint 1: 21 | Sprint 2: 25 | Sprint 3: 23
Average: 23 points/sprint
\`\`\`

**2. Cycle Time:**
\`\`\`
Work start → Work done
Target: Consistent, decreasing

Story A: Started Jan 1, Done Jan 4 = 3 days
Story B: Started Jan 2, Done Jan 8 = 6 days
Average Cycle Time: 4.5 days
\`\`\`

**3. Lead Time:**
\`\`\`
Request → Delivery
Total time customer waits

Request: Dec 15
Work Start: Jan 1
Done: Jan 4
Lead Time: 20 days
\`\`\`

**4. Sprint Burndown:**
\`\`\`
Points |━━━━
       |    ╲ Ideal
       |     ╲━━
       |       ╲ Actual
       |        ╲
       +───────────
        Sprint Days
\`\`\`

**5. Cumulative Flow:**
\`\`\`
Work   |    Done  ████████
Items  |  Review  ████░░░░
       |  In Prog ███░░░░░
       |  To Do   ██░░░░░░
       +─────────────────
            Time →
\`\`\`

**Metric Anti-patterns:**
\`\`\`
❌ Using velocity to compare teams
❌ Rewarding velocity increases
❌ Punishing low velocity
❌ Gaming metrics
❌ Too many metrics
\`\`\`

**Health Metrics:**
\`\`\`
- Sprint goal completion rate
- Defect escape rate
- Team happiness
- Retrospective action item completion
- Backlog health (ready items)
\`\`\``
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you scale Agile across multiple teams?",
            answer: `## Scaling Agile

**SAFe (Scaled Agile Framework):**
\`\`\`
Portfolio Level
├── Epics, Strategic themes
├── Portfolio Kanban
└── Lean budgets

Large Solution Level
├── Solution trains
├── Multiple ARTs
└── Suppliers integration

Program Level (ART)
├── Release trains
├── Program increments (8-12 weeks)
└── System demos

Team Level
├── Scrum teams
├── Kanban teams
└── 2-week iterations
\`\`\`

**LeSS (Large Scale Scrum):**
\`\`\`
Principles:
- Single Product Backlog
- Single Product Owner
- One Sprint for all teams
- Joint Sprint Review

LeSS: 2-8 teams
LeSS Huge: 8+ teams, Area POs
\`\`\`

**Spotify Model:**
\`\`\`
Squad (Team)
├── Autonomous team
├── Long-term mission
└── Full stack

Tribe (Department)
├── Collection of squads
├── Shared domain
└── Tribe Lead

Chapter (Specialty)
├── Same specialty across squads
├── Chapter Lead
└── Skills development

Guild (Interest)
├── Cross-tribe community
├── Voluntary membership
└── Knowledge sharing
\`\`\`

**Scrum@Scale:**
\`\`\`
Scrum of Scrums (SoS):
- Representatives from each team
- Daily coordination
- Remove cross-team blockers

MetaScrum:
- Product Owners coordination
- Backlog alignment
- Release coordination
\`\`\`

**Common Challenges:**
- ❌ Dependencies between teams
- ❌ Integration complexity
- ❌ Communication overhead
- ❌ Consistent practices`
        },
        {
            id: 22,
            question: "How do you integrate DevOps practices with Agile?",
            answer: `## AgileOps Integration

**DevOps + Agile:**
\`\`\`
Agile (Development)  +  DevOps (Delivery)
        ↓                      ↓
   What to build      How to deliver fast
        ↓                      ↓
   Sprint cycles       CI/CD pipelines
\`\`\`

**Continuous Integration:**
\`\`\`yaml
# Pipeline per sprint/story
on:
  pull_request:
    branches: [main]

jobs:
  test:
    steps:
      - run: npm test
      - run: npm run lint
      - run: npm run security-check
\`\`\`

**Sprint Integration:**
\`\`\`
Sprint Planning:
- Include DevOps tasks
- Infrastructure stories
- Security requirements

Definition of Done:
☐ Deployed to staging
☐ Monitoring configured
☐ Runbook updated
☐ Security scan passed
\`\`\`

**Deployment Strategies:**
\`\`\`
Blue-Green:
[Blue (Live)] [Green (New)]
      ↓ switch traffic ↓

Canary:
[90% Old] [10% New]
      ↓ gradual rollout ↓

Feature Flags:
if (flags.newFeature) {
  renderNew()
} else {
  renderOld()
}
\`\`\`

**Infrastructure as Code:**
\`\`\`javascript
// Treat infrastructure as stories
Story: Add Redis caching layer
- Terraform configuration
- Security group rules
- Monitoring alerts
- Documentation
\`\`\`

**Monitoring Integration:**
\`\`\`
Team Dashboard:
- Deployment frequency
- Lead time for changes
- Change failure rate
- Mean recovery time
- Sprint metrics overlay
\`\`\`

**DevOps Ceremonies:**
\`\`\`
- Ops rep in standups
- "Ops stories" in backlog
- Blameless post-mortems
- Joint retrospectives
\`\`\``
        },
        {
            id: 23,
            question: "How do you handle Agile transformation resistance?",
            answer: `## Agile Transformation Challenges

**Common Resistance Sources:**

**1. Management:**
\`\`\`
Concerns:
- Loss of control
- Unclear ROI
- Reporting changes
- Timeline predictability

Solutions:
- Show data from pilot teams
- Maintain transparency
- Agile metrics training
- Executive coaching
\`\`\`

**2. Teams:**
\`\`\`
Concerns:
- More meetings
- Uncomfortable visibility
- Skills gap
- Past failed attempts

Solutions:
- Start with willing teams
- Reduce meeting overhead
- Provide training
- Celebrate small wins
\`\`\`

**Transformation Approach:**

**Phase 1: Foundation**
\`\`\`
- Executive sponsorship
- Pilot team selection
- Coach/trainer identification
- Success metrics defined
\`\`\`

**Phase 2: Pilot**
\`\`\`
- 2-3 teams
- Full Scrum implementation
- Regular check-ins
- Document learnings
- 3-6 month pilot
\`\`\`

**Phase 3: Scale**
\`\`\`
- Train additional teams
- Share pilot success
- Adapt based on learnings
- Build internal coaches
\`\`\`

**Change Management:**
\`\`\`
Kotter's 8 Steps:
1. Create urgency
2. Build coalition
3. Form vision
4. Communicate
5. Remove obstacles
6. Create quick wins
7. Build on wins
8. Anchor changes
\`\`\`

**Measuring Success:**
\`\`\`
- Team satisfaction
- Delivery frequency
- Quality metrics
- Customer satisfaction
- Employee retention
\`\`\``
        },
        {
            id: 24,
            question: "How do you conduct effective backlog refinement?",
            answer: `## Backlog Refinement (Grooming)

**Purpose:**
- Ensure stories are "Ready" for sprints
- Add detail and acceptance criteria
- Estimate complexity
- Split large items
- Remove obsolete items

**Meeting Structure:**
\`\`\`
Frequency: 1-2 times per week
Duration: 1-2 hours
Attendees: PO, SM, Dev Team
Focus: Next 2-3 sprints of work
\`\`\`

**Refinement Process:**

**1. Review Items:**
\`\`\`
For each story:
- PO presents context
- Team asks questions
- Clarify acceptance criteria
- Identify dependencies
- Estimate complexity
\`\`\`

**2. Story Splitting:**
\`\`\`
EPIC: User Authentication
├── Story: Email/password login
├── Story: Social login (Google)
├── Story: Password reset
├── Story: Session management
└── Story: Two-factor auth
\`\`\`

**3. Acceptance Criteria:**
\`\`\`
Story: User Login
Given I am on the login page
When I enter valid credentials
Then I am redirected to dashboard
And I see a welcome message

When I enter invalid credentials
Then I see an error message
And I remain on the login page
And credentials are not logged
\`\`\`

**4. Definition of Ready:**
\`\`\`
☐ Acceptance criteria clear
☐ Dependencies identified
☐ Estimated by team
☐ Small enough for sprint
☐ No blockers
☐ Design/mockups available
☐ Technical approach discussed
\`\`\`

**Best Practices:**
\`\`\`
- Look 2-3 sprints ahead
- Don't refine too far ahead
- Whole team participates
- Timebox discussions
- Track refinement time (5-10% of capacity)
\`\`\``
        },
        {
            id: 25,
            question: "How do you measure team health in Agile?",
            answer: `## Team Health Assessment

**Health Indicators:**

**1. Squad Health Check (Spotify):**
\`\`\`
Dimension          | Status | Trend
-------------------|--------|------
Easy to release    |   🟢   |  ↑
Teamwork          |   🟢   |  →
Fun               |   🟡   |  ↓
Learning          |   🟢   |  ↑
Mission           |   🟢   |  →
Pawns/Players     |   🟡   |  →
Speed             |   🟡   |  ↑
Suitable process  |   🟢   |  →
Support           |   🔴   |  ↓
Health of codebase|   🟡   |  →

🟢 Good  🟡 Some issues  🔴 Problems
↑ Improving  → Stable  ↓ Declining
\`\`\`

**2. Team Satisfaction Survey:**
\`\`\`
Questions (1-5 scale):
- I understand our sprint goals
- I have what I need to do my job
- My opinions are valued
- We handle conflict constructively
- I'm proud of our work
- I'd recommend this team

Anonymous, monthly surveys
\`\`\`

**3. Agile Fluency Model:**
\`\`\`
Zone 1: Focusing (teams)
- Transparency
- Team ownership
- Basic Agile practices

Zone 2: Delivering (technical)
- Low defects
- Sustainable pace
- Technical excellence

Zone 3: Optimizing (business)
- Business metrics driven
- Customer focus
- Continuous discovery

Zone 4: Strengthening (organization)
- Cross-team optimization
- Systemic improvement
\`\`\`

**Retrospective Health:**
\`\`\`
Track:
- Are people speaking up?
- Are actions being completed?
- Is improvement visible?
- Is psychological safety maintained?
\`\`\`

**Warning Signs:**
\`\`\`
❌ Decreased velocity without explanation
❌ Rising defect count
❌ Team turnover
❌ Skipping ceremonies
❌ Blame culture
❌ Lack of collaboration
\`\`\``
        },
        {
            id: 26,
            question: "How do you handle dependencies in Agile?",
            answer: `## Managing Dependencies

**Types of Dependencies:**

**1. Team Dependencies:**
\`\`\`
Team A needs Team B's API
Team A: Frontend login feature
Team B: Authentication service

Solution: Early communication, shared planning
\`\`\`

**2. Technical Dependencies:**
\`\`\`
Feature requires infrastructure change
Story: Deploy to Kubernetes
Depends on: K8s cluster setup

Solution: Infrastructure in sprint 0
\`\`\`

**3. External Dependencies:**
\`\`\`
Third-party API integration
Vendor delivery required

Solution: Buffer time, parallel work
\`\`\`

**Visualization:**
\`\`\`
Dependency Board:
Sprint 1         Sprint 2         Sprint 3
Team A: [Login]──────→ [Profile]
           ↓
Team B: [Auth API]────→ [Sessions]────→ [OAuth]
           ↑
Team C: [Database]
\`\`\`

**Strategies:**

**1. Dependency Mapping:**
\`\`\`
| Story | Depends On | Team | Sprint |
|-------|------------|------|--------|
| Login | Auth API   | B    | 1      |
| Cart  | Payment    | C    | 2      |
\`\`\`

**2. Scrum of Scrums:**
\`\`\`
Daily cross-team sync:
- What affects other teams?
- What do we need from others?
- Blockers across teams
\`\`\`

**3. Dependency Sprints:**
\`\`\`
Sprint 0: Foundation
- Shared components
- APIs defined
- Contracts agreed
\`\`\`

**4. Contract First:**
\`\`\`
// Define API contract before implementation
{
  "endpoint": "/api/users",
  "method": "GET",
  "response": { "users": [] }
}

Teams can work independently
\`\`\`

**Reducing Dependencies:**
- Microservices architecture
- Feature teams over component teams
- Clear interfaces
- Early integration`
        },
        {
            id: 27,
            question: "What is SAFe and how does it work?",
            answer: `## Scaled Agile Framework (SAFe)

**SAFe Levels:**

**1. Team Level:**
\`\`\`
- Agile teams (Scrum/Kanban)
- 5-11 members
- 2-week iterations
- Standard Agile practices
\`\`\`

**2. Program Level (ART):**
\`\`\`
Agile Release Train:
- 5-12 teams
- 8-12 week Program Increment (PI)
- Aligned objectives
- System demos every 2 weeks

Key Roles:
- Release Train Engineer (RTE)
- Product Management
- System Architect
\`\`\`

**3. Large Solution Level:**
\`\`\`
Multiple ARTs working together:
- Solution trains
- Supplier integration
- Complex system development
\`\`\`

**4. Portfolio Level:**
\`\`\`
Strategic alignment:
- Lean Portfolio Management
- Epic ownership
- Lean budgets
- Strategic themes
\`\`\`

**PI Planning:**
\`\`\`
Day 1:
- Business context (2 hrs)
- Product vision (1.5 hrs)
- Architecture vision (1.5 hrs)
- Team breakouts (3 hrs)
- Draft plan review (2 hrs)

Day 2:
- Planning adjustments (2 hrs)
- Team breakouts (3 hrs)
- Final plan review (2 hrs)
- Confidence vote
\`\`\`

**Program Board:**
\`\`\`
Iterations → |  1  |  2  |  3  |  4  |  5  |
Team A       | [Feature A─────────────][B]  |
Team B       | [Enabler]──→[Feature C────]  |
Team C       |     [Feature D──────────────]|
                    ↓ dependency
\`\`\`

**SAFe Metrics:**
- Program Predictability
- Feature cycle time
- Innovation accounting
- Customer satisfaction`
        },
        {
            id: 28,
            question: "How do you handle estimation with uncertainty?",
            answer: `## Estimation Under Uncertainty

**Sources of Uncertainty:**

\`\`\`
Technical:
- New technology
- Unknown complexity
- Integration unknowns

Requirements:
- Unclear scope
- Changing needs
- Missing details

External:
- Third-party dependencies
- Regulatory changes
- Market shifts
\`\`\`

**Techniques:**

**1. Three-Point Estimation:**
\`\`\`
O = Optimistic (10% chance)
M = Most Likely (80% chance)
P = Pessimistic (10% chance)

Expected = (O + 4M + P) / 6
StdDev = (P - O) / 6

Example:
O = 3 days, M = 5 days, P = 14 days
Expected = (3 + 20 + 14) / 6 = 6.2 days
Range: 6.2 ± 1.8 days
\`\`\`

**2. Range Estimation:**
\`\`\`
Instead of: "5 days"
Say: "3-8 days" with 80% confidence
\`\`\`

**3. Spike Story:**
\`\`\`
Uncertainty: We don't know how to integrate X

Spike (timeboxed):
"Investigate X integration options (2 days)"

Output:
- Technical approach
- Revised estimate
- Risk assessment
\`\`\`

**4. Cone of Uncertainty:**
\`\`\`
Estimate accuracy over time:
                        4x
           ↗──────────────────
Initial  ─────────────────────── Actual
         ↘──────────────────
                        0.25x

Early: Estimates vary 4x-0.25x
Refined: Variance narrows with knowledge
\`\`\`

**5. Monte Carlo Simulation:**
\`\`\`
Run 1000 iterations with ranges
Plot probability distribution
"80% chance of 8-12 sprints"
\`\`\`

**Communicating Uncertainty:**
\`\`\`
"Based on current knowledge:
 Best case: 3 sprints
 Most likely: 5 sprints
 Worst case: 8 sprints
 
 Confidence improves after spike in sprint 1"
\`\`\``
        },
        {
            id: 29,
            question: "How do you create and maintain a product roadmap in Agile?",
            answer: `## Agile Product Roadmap

**Roadmap Purpose:**
- Strategic vision
- Stakeholder alignment
- Release planning
- Dependency coordination

**Types of Roadmaps:**

**1. Theme-Based:**
\`\`\`
Q1: Authentication & Security
    - Login improvements
    - 2FA implementation
    - Security audit

Q2: Performance & Scale
    - Caching layer
    - Database optimization
    - CDN integration

Q3: User Experience
    - Mobile redesign
    - Accessibility
    - Personalization
\`\`\`

**2. Now/Next/Later:**
\`\`\`
NOW (This Quarter):
├── Feature A (In Progress)
├── Feature B (Starting)
└── Bug fixes

NEXT (Next Quarter):
├── Feature C (Planned)
└── Feature D (Planned)

LATER (6+ months):
├── Feature E (Exploratory)
└── Feature F (Under consideration)
\`\`\`

**3. Goal-Oriented:**
\`\`\`
Goal: Increase conversion by 20%
├── Checkout optimization
├── Payment options
└── Cart persistence

Goal: Reduce support tickets by 30%
├── FAQ improvements
├── Self-service tools
└── Better error messages
\`\`\`

**Roadmap Review Cadence:**
\`\`\`
Weekly: Team level progress
Monthly: Stakeholder review
Quarterly: Strategic re-planning
\`\`\`

**Balancing Flexibility:**
\`\`\`
Near-term (0-3 months): Detailed, committed
Mid-term (3-6 months): Directional, flexible
Long-term (6+ months): Themes, exploratory

"Plans are useless, planning is indispensable"
\`\`\`

**Tool Integration:**
\`\`\`
Roadmap → Epics → Stories → Tasks
   ↓
Jira/Azure DevOps
   ↓
Sprint Planning
\`\`\``
        },
        {
            id: 30,
            question: "How do you combine Agile with compliance requirements (regulated industries)?",
            answer: `## Agile in Regulated Industries

**Challenges:**
\`\`\`
- Documentation requirements
- Audit trails
- Change control
- Validation requirements
- Traceability
\`\`\`

**Framework Adaptations:**

**1. Documentation as Stories:**
\`\`\`
Story: Create Risk Assessment Document
Acceptance Criteria:
- All identified risks documented
- Mitigation strategies defined
- Stakeholder sign-off obtained
- Version controlled

Definition of Done:
☐ Document reviewed
☐ Compliance officer approved
☐ Stored in controlled system
\`\`\`

**2. Traceability:**
\`\`\`
Requirement → Story → Test → Evidence

REQ-001: User Authentication
├── STORY-101: Login implementation
│   ├── TEST-201: Unit tests
│   ├── TEST-202: Integration tests
│   └── DOC-301: User guide
└── Evidence: Test reports, review records
\`\`\`

**3. Validation in Sprints:**
\`\`\`
Sprint Activities:
- Development
- Testing
- Documentation
- Validation
- Review

Each increment = potentially validated
\`\`\`

**4. Continuous Compliance:**
\`\`\`yaml
# CI/CD with compliance checks
pipeline:
  - build
  - test
  - security_scan
  - compliance_check
  - documentation_generation
  - audit_trail
\`\`\`

**Definition of Done (Regulated):**
\`\`\`
☐ Code complete and reviewed
☐ Unit tests (90% coverage)
☐ Security scan passed
☐ Design document updated
☐ Test cases documented
☐ Test evidence captured
☐ Risk assessment updated
☐ Compliance checklist complete
☐ Audit trail documented
\`\`\`

**Key Practices:**
\`\`\`
- Automated documentation generation
- Living documentation
- Continuous validation
- Integrated compliance tools
- Regular auditor engagement
- Risk-based approach
\`\`\``
        }
    ]
};

module.exports = agileQuestions;
