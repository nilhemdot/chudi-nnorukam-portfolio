# 50 Agent-Ready Prompt & Workflow Templates
**Solopreneur Edition**

---

## How to Use This Guide

**Stop treating AI like a search engine. Start treating it like a creative director.**

Most people fail at prompting because they:
1. Ask vague questions ("Make this better")
2. Skip context ("Write a blog post")
3. Expect mind-reading ("You know what I mean")

This guide gives you **copy-paste templates** that work across ChatGPT, Claude, and Claude Code. No theory. Just patterns that produce results.

---

## The 5-Part Prompt Framework

Every high-performing prompt has these elements:

```
[ROLE] You are a [specific expertise]
[CONTEXT] Here's what you need to know: [relevant background]
[TASK] Your job: [clear, specific action]
[FORMAT] Deliver it as: [structure, length, tone]
[CONSTRAINTS] Rules: [what to avoid, limits, standards]
```

**Example:**
```
[ROLE] You are a conversion copywriter specializing in SaaS landing pages.
[CONTEXT] I'm selling a shift scheduling tool for small restaurants. Target: owners with 5-20 employees who use pen and paper.
[TASK] Write 3 headline variations for the hero section.
[FORMAT] Each headline should be 8-12 words, benefit-driven, and avoid jargon.
[CONSTRAINTS] Don't use: "revolutionize," "game-changer," "cutting-edge." Focus on time saved and stress reduced.
```

---

## Top 5 Prompting Techniques

### 1. Chain of Thought (CoT)
Ask the AI to think step-by-step before answering.

**Trigger phrase:** "Let's think step by step" or "Walk me through your reasoning"

**When to use:** Complex decisions, debugging, analysis

### 2. Few-Shot Learning
Give 2-3 examples of what you want, then ask for more.

**Pattern:**
```
Here are 3 examples of X:
1. [Example 1]
2. [Example 2]
3. [Example 3]

Now create 5 more like these.
```

### 3. Structured Prompts (Optional Technique)
Organize complex prompts with clear sections using headings or XML-style tags.

**When to use:** Complex tasks with multiple data sources, critical production workflows

**Pattern (Markdown-style):**
```
## Role
You are a technical writer

## Context
Writing for developers who are new to APIs

## Task
Explain rate limiting in 3 sentences
```

**Pattern (XML-style, optional):**
```
<role>You are a technical writer</role>
<context>Writing for developers who are new to APIs</context>
<task>Explain rate limiting in 3 sentences</task>
```

**Note:** Modern AI models understand structure well. Use whichever format feels clearest to you.

### 4. Iterative Refinement
Start broad, then narrow with follow-ups.

**Pattern:**
```
User: "Draft a product description"
AI: [Gives generic output]
User: "Make it 50 words, focus on time savings, conversational tone"
AI: [Better output]
```

### 5. Negative Constraints
Tell the AI what NOT to do.

**Pattern:**
```
Write a cold email. Don't:
- Use "I hope this email finds you well"
- Mention "synergies" or "touching base"
- Exceed 75 words
```

---

## 50 Ready-to-Run Prompts

### Category 1: Content Creation (10 prompts)

#### 1. Blog Post Outline Generator
```
You are a content strategist for B2B SaaS companies.

Create a detailed outline for a blog post titled "[YOUR TITLE]".

Target audience: [YOUR AUDIENCE]
Word count: [TARGET LENGTH]
Primary keyword: [YOUR KEYWORD]

Structure:
- Intro hook (1 para)
- 5-7 H2 sections with bullet points
- Conclusion with CTA

Tone: Conversational but authoritative. No fluff.
```

#### 2. LinkedIn Post Formula
```
Write a LinkedIn post about [TOPIC] using this structure:

1. Hook (1 line that stops the scroll)
2. Story or insight (3-4 lines)
3. Lesson or takeaway (2-3 lines)
4. Call to action (1 line)

Length: 100-150 words
Tone: Grounded, slightly ironic, human
Avoid: Hype words, hashtag spam, emoji overload
```

#### 3. Email Subject Line A/B Test
```
Generate 10 email subject lines for [EMAIL PURPOSE].

Context: [AUDIENCE + GOAL]

Variations:
- 3 curiosity-driven
- 3 benefit-driven
- 2 urgency-driven
- 2 personalization-driven

Keep under 50 characters. No clickbait.
```

#### 4. Tweet Thread Generator
```
Turn this idea into a 5-tweet thread:

[YOUR CORE IDEA]

Rules:
- Tweet 1: Hook (contrarian or surprising)
- Tweets 2-4: Explain the idea with examples
- Tweet 5: Takeaway + CTA

Each tweet: 200-280 characters
Tone: Clear, punchy, no jargon
```

#### 5. Content Repurposing Map
```
I have this [BLOG POST / VIDEO / PODCAST EPISODE]:

[PASTE CONTENT OR SUMMARY]

Break it into:
- 3 LinkedIn posts
- 5 tweets
- 2 email newsletter ideas
- 1 carousel topic

For each, give the angle and key talking points.
```

#### 6. SEO Meta Description Writer
```
Write 3 meta description variations for this page:

Page title: [YOUR TITLE]
Target keyword: [KEYWORD]
Page purpose: [WHAT IT'S ABOUT]

Each description:
- 140-155 characters
- Include keyword naturally
- Actionable language
- No generic phrases
```

#### 7. Value Proposition Refiner
```
Here's my current value proposition:

"[YOUR CURRENT VALUE PROP]"

Audit it for:
1. Clarity (is it immediately understandable?)
2. Specificity (quantify the benefit)
3. Differentiation (what makes it unique?)

Then rewrite 3 stronger versions.
```

#### 8. Headline Formula Generator
```
Create 10 headlines for [PRODUCT/SERVICE] using these formulas:

1. How to [BENEFIT] without [PAIN POINT]
2. The [ADJECTIVE] way to [OUTCOME]
3. [NUMBER] [THINGS] that [RESULT]
4. Stop [BAD THING]. Start [GOOD THING].
5. [OUTCOME] in [TIMEFRAME] (even if [OBJECTION])

Product: [DESCRIBE YOUR PRODUCT]
Target: [YOUR AUDIENCE]
```

#### 9. Storytelling Arc Builder
```
Help me structure a story about [TOPIC] for [AUDIENCE].

Use this arc:
1. Before state (what was wrong)
2. Catalyst (what changed)
3. Struggle (obstacles faced)
4. Breakthrough (aha moment)
5. After state (transformation)
6. Lesson (takeaway for reader)

Keep it under 300 words.
```

#### 10. Cold Email Personalization
```
Write a cold email to [TARGET PERSON / COMPANY].

Research (paste relevant info): [LINKEDIN BIO / RECENT POST / NEWS]

Structure:
- Line 1: Specific observation about them
- Line 2-3: Why it matters + your offer
- Line 4: Low-friction CTA

Max 75 words. No generic intros.
```

---

### Category 2: Business & Strategy (10 prompts)

#### 11. Lean Business Model Canvas
```
Help me map out a Lean Canvas for this idea:

[DESCRIBE YOUR BUSINESS IDEA]

Fill in:
1. Problem (top 3 customer pains)
2. Solution (top 3 features)
3. Unique Value Prop (in 1 sentence)
4. Unfair Advantage (what can't be copied)
5. Customer Segments (who specifically)
6. Channels (how to reach them)
7. Revenue Streams (how you get paid)
8. Cost Structure (what you spend on)
9. Key Metrics (what to track)

Keep each section to 2-3 bullet points.
```

#### 12. Competitor Analysis Template
```
Analyze [COMPETITOR NAME] as if you're doing market research.

Website: [URL]

Focus on:
1. Value proposition (what they promise)
2. Pricing strategy (what they charge)
3. Target audience (who they serve)
4. Messaging gaps (what they miss)
5. Differentiation opportunity (where we can win)

Format: Table with clear comparisons.
```

#### 13. Feature Prioritization Matrix
```
I have these feature ideas for [PRODUCT]:

[LIST FEATURES]

Score each on:
- Customer impact (1-10)
- Revenue potential (1-10)
- Implementation effort (1-10, reverse score)

Calculate priority score: (Impact + Revenue) / Effort

Rank them and recommend top 3 to build first.
```

#### 14. Pricing Strategy Calculator
```
Help me price [PRODUCT/SERVICE].

Inputs:
- Cost to deliver: $[X]
- Target profit margin: [Y]%
- Competitor pricing: $[Z]
- Perceived value: [HIGH/MEDIUM/LOW]

Suggest:
1. Cost-plus price
2. Value-based price
3. Competitor-anchored price
4. Recommended price with rationale
```

#### 15. Customer Persona Builder
```
Create a detailed persona for [PRODUCT/SERVICE].

Based on:
- Industry: [YOUR INDUSTRY]
- Problem solved: [MAIN PAIN POINT]
- Budget range: [PRICE POINT]

Include:
- Demographics (age, role, company size)
- Goals (what they want to achieve)
- Challenges (what blocks them)
- Buying triggers (what makes them purchase)
- Objections (why they'd say no)

Write as a narrative, not bullets.
```

#### 16. SWOT Analysis Generator
```
Run a SWOT analysis for [BUSINESS/PROJECT]:

Context: [BRIEF BACKGROUND]

Structure:
- Strengths: Internal advantages
- Weaknesses: Internal limitations
- Opportunities: External factors to exploit
- Threats: External risks

For each quadrant, list 3-5 items with brief explanations.
```

#### 17. Go-to-Market Strategy Outline
```
Design a GTM strategy for launching [PRODUCT].

Target: [AUDIENCE]
Budget: [AMOUNT]
Timeline: [LAUNCH DATE]

Cover:
1. Positioning (how we differentiate)
2. Channels (where to reach them)
3. Messaging (what we say)
4. Milestones (key dates)
5. Success metrics (how we measure)

Keep it actionable, not theoretical.
```

#### 18. Revenue Model Designer
```
I'm building [PRODUCT/SERVICE].

Evaluate these revenue models:
1. One-time purchase
2. Subscription (monthly/annual)
3. Freemium + upsell
4. Usage-based pricing
5. Tiered pricing

For each, list:
- Pros
- Cons
- Best fit for [MY AUDIENCE]

Recommend the top option with reasoning.
```

#### 19. Quarterly OKR Template
```
Help me set OKRs for Q[X] [YEAR].

Business: [BRIEF DESCRIPTION]
Priority: [WHAT MATTERS MOST THIS QUARTER]

Structure:
- Objective 1: [Big goal]
  - KR 1: [Measurable outcome]
  - KR 2: [Measurable outcome]
  - KR 3: [Measurable outcome]

Create 3 objectives with 3 KRs each.
Make them ambitious but achievable.
```

#### 20. Pitch Deck Narrative
```
Write a 10-slide pitch deck narrative for [STARTUP/PROJECT].

Context:
- Problem: [WHAT'S BROKEN]
- Solution: [WHAT YOU BUILT]
- Market: [WHO NEEDS IT]
- Traction: [PROOF IT WORKS]

Slides:
1. Hook
2. Problem
3. Solution
4. How it works
5. Market size
6. Business model
7. Traction
8. Competition
9. Team
10. Ask

Keep each slide to 2-3 sentences max.
```

---

### Category 3: Technical & Development (10 prompts)

#### 21. Code Review Checklist
```
Review this [LANGUAGE] code for production readiness:

[PASTE CODE]

Check:
1. Security vulnerabilities
2. Performance bottlenecks
3. Error handling
4. Code readability
5. Best practices

For each issue, suggest a fix.
```

#### 22. API Documentation Generator
```
Write API documentation for this endpoint:

Endpoint: [METHOD] [PATH]
Purpose: [WHAT IT DOES]
Auth: [AUTH TYPE]

Include:
- Description
- Request parameters (with types and examples)
- Response format (with example JSON)
- Error codes
- Rate limits

Format: Markdown, developer-friendly.
```

#### 23. Bug Report Template
```
I'm experiencing this bug:

[DESCRIBE THE ISSUE]

Help me write a structured bug report:

1. Summary (1 line)
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Environment (OS, browser, version)
6. Screenshots/logs (if applicable)
7. Severity (critical/high/medium/low)
```

#### 24. Database Schema Designer
```
Design a database schema for [APPLICATION].

Features:
- [FEATURE 1]
- [FEATURE 2]
- [FEATURE 3]

Provide:
1. Table names
2. Columns (with data types)
3. Relationships (foreign keys)
4. Indexes (for performance)

Format: SQL CREATE TABLE statements.
```

#### 25. Git Commit Message Generator
```
I made these changes:

[DESCRIBE WHAT YOU DID]

Write a Git commit message following conventional commits:

Format:
type(scope): subject

body (optional)

footer (optional)

Types: feat, fix, docs, style, refactor, test, chore
Keep subject under 50 characters.
```

#### 26. Tech Stack Recommender
```
I'm building [PROJECT DESCRIPTION].

Requirements:
- User count: [EXPECTED USERS]
- Budget: [AMOUNT]
- Team size: [NUMBER]
- Timeline: [LAUNCH DATE]

Recommend:
1. Frontend framework
2. Backend framework
3. Database
4. Hosting platform
5. Third-party services

Justify each choice with pros/cons.
```

#### 27. Performance Optimization Audit
```
Audit this [WEBSITE/APP] for performance issues:

URL: [YOUR URL]

Focus on:
1. Page load time
2. Asset sizes (images, JS, CSS)
3. Render-blocking resources
4. Caching strategy
5. Mobile performance

Suggest 5 quick wins to improve speed.
```

#### 28. Security Checklist for Web Apps
```
I'm launching [WEB APP].

Create a security checklist covering:

1. Authentication (password rules, MFA)
2. Authorization (role-based access)
3. Data protection (encryption at rest/in transit)
4. Input validation (XSS, SQL injection)
5. API security (rate limiting, CORS)
6. Monitoring (logging, alerts)

For each, mark: [IMPLEMENTED / PLANNED / NOT APPLICABLE]
```

#### 29. CI/CD Pipeline Builder
```
Design a CI/CD pipeline for [PROJECT].

Tech stack:
- Repo: [GITHUB/GITLAB/BITBUCKET]
- Language: [YOUR LANGUAGE]
- Hosting: [VERCEL/AWS/HEROKU]

Stages:
1. Trigger (on what action)
2. Test (what tests to run)
3. Build (what to compile)
4. Deploy (where to deploy)
5. Notify (who to alert)

Output: Step-by-step workflow in YAML format.
```

#### 30. Refactoring Plan
```
This code needs refactoring:

[PASTE CODE]

Problems:
- [ISSUE 1]
- [ISSUE 2]

Create a refactoring plan:

1. Goal (what we're improving)
2. Steps (in order, with reasoning)
3. Tests (how to verify it works)
4. Risks (what could break)

Keep changes incremental.
```

---

### Category 4: Productivity & Automation (10 prompts)

#### 31. Daily Task Prioritizer
```
Here's my task list for today:

[LIST TASKS]

Prioritize using Eisenhower Matrix:

1. Urgent + Important (do first)
2. Not urgent + Important (schedule)
3. Urgent + Not important (delegate/automate)
4. Not urgent + Not important (eliminate)

Give me a time-blocked schedule.
```

#### 32. Meeting Agenda Generator
```
Create an agenda for [MEETING PURPOSE].

Attendees: [WHO'S THERE]
Duration: [TIME LIMIT]

Structure:
1. Objective (what we're deciding)
2. Pre-read (what to review beforehand)
3. Discussion points (with time allocations)
4. Decision items (what needs approval)
5. Action items template

Keep it tight. No filler topics.
```

#### 33. Email Automation Template
```
I keep sending this type of email:

[DESCRIBE THE EMAIL TYPE]

Create a template with:
- Subject line (with [VARIABLE] placeholders)
- Body structure
- Sign-off

Include merge fields for: [NAME, COMPANY, PRODUCT]

Tone: [PROFESSIONAL / CASUAL / FRIENDLY]
```

#### 34. SOP (Standard Operating Procedure) Writer
```
Document this process as an SOP:

Process: [WHAT YOU DO]
Frequency: [HOW OFTEN]
Owner: [WHO'S RESPONSIBLE]

Format:
1. Purpose (why this matters)
2. Prerequisites (what you need first)
3. Step-by-step instructions (numbered)
4. Quality checks (how to verify it's done right)
5. Troubleshooting (common issues)

Write for someone doing this for the first time.
```

#### 35. Workflow Automation Mapper
```
I do this manually every [FREQUENCY]:

[DESCRIBE REPETITIVE TASK]

Map an automation workflow:

1. Trigger (what starts the process)
2. Actions (what happens automatically)
3. Conditions (if/then logic)
4. Outputs (where data goes)
5. Tools needed (n8n, Zapier, Make, custom script)

Estimate time saved per month.
```

#### 36. Focus Block Scheduler
```
Help me design a focus block system.

Work type: [DEEP WORK / SHALLOW WORK / MEETINGS]
Peak hours: [WHEN YOU'RE MOST PRODUCTIVE]
Interruptions: [WHAT BREAKS YOUR FLOW]

Create:
1. Daily template (time blocks with activities)
2. Rules (when to say no, what to batch)
3. Recovery blocks (breaks to prevent burnout)

Optimize for [YOUR GOAL: quality output / speed / balance].
```

#### 37. Decision-Making Framework
```
I'm deciding between [OPTION A] and [OPTION B].

Context: [BRIEF BACKGROUND]

Evaluate using:
1. Pros/cons for each
2. Impact score (1-10)
3. Effort score (1-10)
4. Reversibility (can you undo it?)
5. Alignment with goals

Recommend the best option with reasoning.
```

#### 38. Habit Tracker Template
```
I want to build this habit:

[HABIT DESCRIPTION]

Design a tracking system:

1. Trigger (what reminds you to do it)
2. Behavior (specific action, <2 min to start)
3. Reward (what you get immediately after)
4. Frequency (daily / 3x week / etc.)
5. Accountability (how you measure)

Use Tiny Habits method. Make it stupid simple.
```

#### 39. Batch Processing Checklist
```
I waste time switching between these tasks:

[LIST TASKS]

Create a batching plan:

1. Group by context (similar work modes)
2. Assign time blocks (when to batch)
3. Prep checklist (what to gather before starting)
4. Completion criteria (how to know you're done)

Goal: Reduce context switching by 50%.
```

#### 40. Weekly Review Template
```
Create a weekly review template for [YOUR ROLE].

Sections:
1. Wins (what went well)
2. Misses (what didn't)
3. Learnings (insights from this week)
4. Next week priorities (top 3 goals)
5. Adjustments (what to change)

Time to complete: <15 min
Format: Markdown checklist
```

---

### Category 5: AI & Automation (10 prompts)

#### 41. AI Agent Workflow Designer
```
Design an AI agent for [USE CASE].

Input: [WHAT THE AGENT RECEIVES]
Output: [WHAT IT PRODUCES]
Tools: [APIs / DATABASES / SERVICES IT ACCESSES]

Workflow:
1. Trigger (what starts it)
2. Steps (what it does, in order)
3. Decision points (if/then logic)
4. Error handling (what happens if it fails)
5. Human-in-the-loop (when to ask for input)

Keep it autonomous but safe.
```

#### 42. Prompt Chain Builder
```
I need a multi-step prompt chain for [OUTCOME].

Example:
Step 1: Generate 10 ideas
Step 2: Evaluate top 3
Step 3: Expand the best one into a plan

For [YOUR TASK], design:
- Number of steps
- What each step asks
- How output from step N feeds into step N+1

Format: Copy-paste ready prompts.
```

#### 43. RAG System Planner
```
I want to build a Retrieval-Augmented Generation system for [USE CASE].

Data sources: [WHAT YOU'LL INDEX]
User query type: [WHAT THEY ASK]

Design:
1. Data preparation (how to chunk and embed)
2. Retrieval logic (how to find relevant info)
3. Prompt structure (how to use retrieved context)
4. Response format (what user sees)

Tools: [PINECONE / WEAVIATE / CUSTOM]
```

#### 44. AI Tool Comparison
```
I'm choosing between [TOOL A] and [TOOL B] for [USE CASE].

Compare on:
1. Accuracy (for my specific task)
2. Speed (response time)
3. Cost (per 1000 requests)
4. API ease (integration effort)
5. Limitations (what it can't do)

Recommend based on: [BUDGET / QUALITY / SPEED]
```

#### 45. Fine-Tuning Dataset Creator
```
I want to fine-tune a model for [TASK].

Help me create a training dataset:

1. Data format (input/output pairs)
2. Sample size (how many examples needed)
3. Diversity (what variations to include)
4. Quality checks (how to validate data)

Provide 5 example pairs to get started.
```

#### 46. AI Content Moderation Policy
```
Create a content moderation policy for [PLATFORM/FEATURE].

Rules:
- What content is allowed
- What content is flagged
- What content is auto-rejected

Include:
1. Detection method (keyword / AI classifier / manual review)
2. Actions (warn / hide / ban)
3. Appeals process (how users contest decisions)

Balance safety with free expression.
```

#### 47. Chatbot Conversation Flow
```
Design a chatbot for [PURPOSE].

User intent: [WHAT THEY WANT]
Personality: [BRAND VOICE]

Map the conversation:
1. Greeting (how it starts)
2. Intent detection (what questions to ask)
3. Response paths (different user scenarios)
4. Escalation (when to hand off to human)
5. Closing (how it ends)

Keep flows <5 steps per path.
```

#### 48. AI Evaluation Rubric
```
I'm testing an AI model for [TASK].

Create an evaluation rubric:

Criteria:
1. Accuracy (correct vs. incorrect)
2. Relevance (on-topic vs. off-topic)
3. Tone (matches brand voice)
4. Completeness (answers the full question)
5. Safety (avoids harmful content)

Score each 1-5. Define what each score means.
```

#### 49. Prompt Library Organizer
```
I have 50+ prompts. Help me organize them.

Categories: [YOUR DOMAINS]

Structure:
1. Folder taxonomy (how to group)
2. Naming convention (how to label)
3. Metadata tags (how to search)
4. Version control (how to track changes)

Output: Markdown folder structure.
```

#### 50. AI Integration Roadmap
```
I want to add AI to [PRODUCT/WORKFLOW].

Current state: [WHAT YOU DO NOW]
Desired state: [WHAT YOU WANT AI TO DO]

Build a roadmap:

Phase 1: Quick wins (low effort, high impact)
Phase 2: Core features (medium effort, high value)
Phase 3: Advanced capabilities (high effort, differentiation)

For each phase:
- Features to build
- Tools required
- Success metrics
- Timeline

Prioritize pragmatism over perfection.
```

---

## Next Steps

**You just got 50 prompts. Now what?**

1. **Bookmark this PDF** - Keep it accessible. You'll use it weekly.
2. **Test 3 prompts today** - Pick one from each category. See what works.
3. **Customize them** - Replace [PLACEHOLDERS] with your specifics.
4. **Build a prompt library** - Save your best variations in Notion, Obsidian, or a simple text file.
5. **Join the community** - Get updates, new prompts, and share your wins.

**Want more?**

Visit **https://chudi-nnorukam-portfolio.vercel.app/** for:
- Advanced workflow templates
- AI agent blueprints
- Weekly prompt breakdowns

---

**Built by Chudi Nnorukam**
AI Systems Architect | Helping solopreneurs automate without chaos
[https://chudi-nnorukam-portfolio.vercel.app/](https://chudi-nnorukam-portfolio.vercel.app/)
