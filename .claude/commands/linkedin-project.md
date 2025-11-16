# LinkedIn Project Generator

**Purpose:** Generate SEO-optimized LinkedIn Project case studies from any repository with automated screenshots and metadata.

---

## Instructions for Claude

When the user runs `/linkedin-project`, you will:

1. **Analyze the current repository** to extract:
   - Project name (from package.json or repo directory name)
   - Tech stack (from package.json dependencies + devDependencies)
   - Project description (from README.md or package.json)
   - Key features (from component files, API routes, data structures)
   - Live URL (from vercel.json, netlify.toml, or deployment config)
   - GitHub URL (from git remote -v)

2. **Ask the user for critical information** (use AskUserQuestion tool):
   - **Problem**: What specific pain point does this project solve? (1-2 sentences)
   - **Target audience**: Who is this for? (solopreneurs, agencies, dev teams, etc.)
   - **Results/Metrics**: Quantified outcomes (time saved, users, performance gains, etc.)
   - **Date range**: When was this project built? (Start month/year, End month/year or "Present")
   - **Project category**: Landing page, Automation tool, SaaS product, Developer tool, Other

3. **Generate SEO-optimized LinkedIn Project entry** using this structure:

### Template Structure (1,800-2,000 characters)

```markdown
**[PROJECT NAME]** | [Tagline with metric/outcome in <10 words]

[HOOK - Pain point or surprising stat - 1 sentence]

**The Problem:**
[2-3 sentences describing specific challenge from user input, who it affects, quantified impact if available]

**The Solution:**
[3-4 sentences on what you built, core technology from tech stack analysis, unique approach. Include framework (SvelteKit/Next.js/etc.), key libraries, and architecture highlights]

**Tech Stack:**
[Comma-separated list from package.json analysis: Framework, UI library, Database, Deployment, Key dependencies]

**Results:**
• [Metric 1: From user input - time/efficiency gain]
• [Metric 2: From user input - user adoption/engagement]
• [Metric 3: From analysis or user input - technical achievement (performance, bundle size, etc.)]

**Key Learnings:**
[1-2 sentences on insights gained - makes it thought leadership. Ask user or infer from project complexity]

[CALL-TO-ACTION]
🔗 Live Demo: [URL from deployment config or user]
📂 GitHub: [URL from git remote]
📩 Interested in [similar outcome from problem]? Let's connect.

[HASHTAGS: 3-5 tags based on tech stack and project category]
Example: #SvelteKit #LeadGeneration #WebPerformance #MicroSaaS
```

### SEO Optimization Rules (CRITICAL)

**Keyword Placement:**
- First 150 characters MUST contain top 3 keywords (framework name, project type, main benefit)
- Project name should include primary keyword (e.g., "AI Content Pipeline" not just "ContentBot")
- Tech stack section = SEO goldmine (each tech name is a searchable keyword)

**Character Count:**
- **Target:** 1,800-2,000 characters (including spaces)
- **Minimum:** 1,600 characters (LinkedIn ranks longer content higher)
- **Maximum:** 2,000 characters (hard limit for readability)

**Hashtag Strategy (2025 LinkedIn Algorithm):**
- **Total:** 3-5 hashtags maximum
- **Mix:** 1-2 broad (#AI Automation, #WebDevelopment) + 2-3 niche (#SvelteKit, #MicroSaaS)
- **Placement:** At the end of description, not inline
- **Avoid:** Generic tags like #Tech #Coding #Developer (too broad, low engagement)

**Metrics Format:**
- Use percentages when impactful ("60% reduction" > "4 hours saved" for relatability)
- Round to memorable numbers (75% > 73.4%)
- Include timeframe ("in first month", "within 30 days")
- Pair quantitative + qualitative when possible

4. **Generate metadata JSON file:**

```json
{
  "project_name": "[Extracted from package.json or repo]",
  "title_seo": "[Project Name] | [Tagline with keyword]",
  "description": "[Full generated description]",
  "tech_stack": ["Framework", "Library1", "Library2", "Deployment"],
  "skills_to_tag": ["Skill1", "Skill2", "Skill3", "Skill4", "Skill5"],
  "hashtags": ["#Tag1", "#Tag2", "#Tag3"],
  "date_range": {
    "start": "YYYY-MM",
    "end": "YYYY-MM or Present"
  },
  "project_url": "[Live demo URL]",
  "github_url": "[Repository URL]",
  "category": "[Project category from user]",
  "character_count": 1850,
  "media_files": ["hero-desktop.png", "mobile-view.png", "feature-highlight.png"]
}
```

5. **Recommend 5 Skills to Tag** (LinkedIn allows max 5):

**Selection Criteria:**
- Core framework (SvelteKit, Next.js, React, Vue)
- Primary language (TypeScript, JavaScript, Python)
- Key competency (Web Performance, API Design, Prompt Engineering)
- Domain expertise (Lead Generation, Workflow Automation, UX Design)
- Deployment/DevOps (Vercel, AWS, CI/CD)

**Prioritize:**
- Technologies explicitly used in project (from package.json)
- Outcome-based skills ("Conversion Optimization" > "HTML/CSS")
- Search-friendly terms (what your ideal client would search for)

6. **Generate Screenshots using Playwright MCP** (if live URL available):

**Screenshot Plan:**
```
1. Hero/Main View (1200x675px) - Primary screenshot
   - Navigate to project URL
   - Capture full viewport at desktop size
   - Save as: dev/linkedin-projects/screenshots/[project-name]-hero-desktop.png

2. Mobile Responsive (800x600px) - Shows mobile optimization
   - Resize viewport to 375x667px (iPhone)
   - Capture full page
   - Save as: dev/linkedin-projects/screenshots/[project-name]-mobile-view.png

3. Feature Highlight (1200x675px) - Key feature or results
   - Navigate to key feature page OR capture metrics dashboard
   - Save as: dev/linkedin-projects/screenshots/[project-name]-feature.png
```

**If no live URL or Playwright fails:**
- Output screenshot checklist in seo-checklist file
- Provide image specifications
- Suggest manual screenshot targets

7. **Create SEO Pre-Publish Checklist:**

Generate markdown file: `dev/linkedin-projects/seo-checklist-[project-name].md`

```markdown
# LinkedIn Project SEO Checklist - [Project Name]

## Content Optimization
- [ ] Title includes primary keyword (framework + project type)
- [ ] First 150 characters contain top 3 keywords
- [ ] Metrics are quantified and specific (not vague like "significant improvement")
- [ ] Tech stack listed explicitly (each item is a keyword)
- [ ] Problem-first framing (hooks readers immediately)
- [ ] 3-5 hashtags included (mix of broad + niche)
- [ ] CTA included (link to demo/GitHub + invitation to connect)
- [ ] Character count: [ACTUAL COUNT] (target: 1,800-2,000)

## Media Optimization
- [ ] At least 1 high-quality image uploaded (1200x675px recommended)
- [ ] Image file names are descriptive (ai-workflow.png not IMG_1234.png)
- [ ] Images compressed (<500KB for fast loading)
- [ ] All links tested (no broken URLs)

## LinkedIn Profile Integration
- [ ] Associated with relevant job/education entry (increases discoverability)
- [ ] 5 skills tagged (max out skill slots)
- [ ] Date range filled (shows recency/relevance)
- [ ] Project pinned to Featured section (if top 3 projects)

## Post-Publishing
- [ ] Share as LinkedIn post within 24 hours (boosts initial engagement)
- [ ] Respond to comments quickly (LinkedIn rewards engagement velocity)
- [ ] Monitor analytics after 7 days (profile views, post engagement)

---

**Recommended Skills to Tag:**
1. [Skill 1]
2. [Skill 2]
3. [Skill 3]
4. [Skill 4]
5. [Skill 5]

**Recommended Hashtags:**
[#Tag1] [#Tag2] [#Tag3] [#Tag4] [#Tag5]
```

8. **Output file structure:**

Create these files in `dev/linkedin-projects/`:

```
dev/linkedin-projects/
├── [project-name]-linkedin.md       # Copy/paste ready description
├── [project-name]-metadata.json     # Structured data
├── seo-checklist-[project-name].md  # Pre-publish checklist
└── screenshots/
    ├── [project-name]-hero-desktop.png
    ├── [project-name]-mobile-view.png
    └── [project-name]-feature.png
```

## Tech Stack Detection Logic

**Framework Detection (package.json dependencies):**
- `@sveltejs/kit` → SvelteKit
- `next` → Next.js
- `react` → React
- `vue` → Vue.js
- `@angular/core` → Angular
- `astro` → Astro
- `gatsby` → Gatsby

**Category Inference:**
- Has Resend/Nodemailer + form validation → Lead Generation Landing Page
- Has n8n/Make.com integrations → Workflow Automation Tool
- Has Stripe/payment processing → SaaS Product
- Has auth (NextAuth/Supabase Auth) + database → Web Application
- Mostly static + fast load times → Marketing Site/Portfolio

**Performance Metrics to Highlight (if detectable):**
- Check for Lighthouse reports in repo
- Bundle size from build output
- Load time claims in README
- Responsive design (mobile-first CSS)

## Example Run

**User runs:** `/linkedin-project`

**Claude asks:**
1. What specific problem does this project solve? (1-2 sentences)
   → "Content creators spend 4+ hours manually repurposing one piece of content for different platforms, leading to burnout and inconsistent posting."

2. Who is the target audience?
   → "Solopreneurs and small content teams"

3. What are the quantified results/metrics?
   → "Reduced time from 4 hours to 15 minutes (93% reduction), client posts daily instead of 2x/week"

4. When was this built?
   → Start: "2024-11", End: "Present"

5. What category best describes this?
   → "Automation Tool"

**Claude generates:**
- `dev/linkedin-projects/repurpose-ai-linkedin.md` (1,850 chars, SEO-optimized)
- `dev/linkedin-projects/repurpose-ai-metadata.json` (structured data)
- `dev/linkedin-projects/seo-checklist-repurpose-ai.md` (pre-publish checks)
- `dev/linkedin-projects/screenshots/` (3 PNG files)

**Claude outputs:**
```
✅ LinkedIn Project generated successfully!

📄 Files created:
- dev/linkedin-projects/repurpose-ai-linkedin.md (1,850 characters)
- dev/linkedin-projects/repurpose-ai-metadata.json
- dev/linkedin-projects/seo-checklist-repurpose-ai.md
- 3 screenshots in dev/linkedin-projects/screenshots/

📋 Next steps:
1. Review dev/linkedin-projects/repurpose-ai-linkedin.md
2. Copy/paste into LinkedIn Projects section
3. Upload screenshots from dev/linkedin-projects/screenshots/
4. Tag 5 skills: [list from metadata]
5. Use hashtags: [list from metadata]
6. Share as post within 24 hours for maximum reach

🔍 SEO Checklist: dev/linkedin-projects/seo-checklist-repurpose-ai.md
```

## Advanced Features

**If user wants to customize:**
- Provide alternative title variations (3 options with different keyword focus)
- Suggest additional metrics based on project type
- Generate alternative hashtag combinations for A/B testing

**If user wants multiple projects:**
- Run command multiple times in different repos
- Or provide `--batch` mode to analyze multiple repos in workspace

**If user wants to update existing project:**
- Read existing LinkedIn project description
- Suggest improvements based on 2025 SEO guidelines
- Re-generate screenshots if URL changed

---

## Reference Files

For templates and examples, see:
- `.claude/commands/linkedin-project/template.md` - Full template with annotations
- `.claude/commands/linkedin-project/examples/` - Sample projects by category
- `.claude/commands/linkedin-project/seo-checklist.md` - Master SEO checklist
- `.claude/commands/linkedin-project/media-guidelines.md` - Screenshot specs

---

**Remember:** The goal is to create a LinkedIn project entry that:
1. ✅ Ranks high in LinkedIn search (keyword-optimized)
2. ✅ Hooks readers immediately (problem-first framing)
3. ✅ Demonstrates real business value (quantified results)
4. ✅ Showcases technical expertise (tech stack transparency)
5. ✅ Drives profile visits and connection requests (strong CTA)

Execute with precision. Every character counts for SEO.
