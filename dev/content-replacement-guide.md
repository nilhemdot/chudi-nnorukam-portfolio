# Content Replacement Guide
**Purpose:** Step-by-step instructions for replacing placeholder content with your real work samples

---

## Overview

The animation implementation includes placeholder/sample content in 3 key areas:
1. **Product Demo** - Placeholder mockup in Hero
2. **Project Cards** - Sample project case studies
3. **Use Cases** - Generic persona content

This guide shows you exactly what to replace and how to do it.

---

## 1. Product Demo Screenshot

### What It Is
The animated prompt template mockup in the Hero section with annotation callouts.

### Current State
- Placeholder grid pattern with fake content blocks
- Generic annotation text

### What You Need to Create

**Option A: Screenshot of Actual Work**
1. Open one of your best prompt templates (Notion, VS Code, Google Doc)
2. Clean up for presentation:
   - Remove any client-specific info
   - Ensure formatting is clear
   - Add comments/annotations if using code
3. Take screenshot at **1200x800px** resolution
4. Annotate key sections you want to highlight

**Option B: Designed Mockup (Recommended)**
1. Use Figma/Canva to create a clean mockup
2. Show 3-4 sections of a prompt template:
   - **Context Variables** - User input section
   - **Output Structure** - Format specification
   - **Error Handling** - Edge case logic
   - **Examples** - Sample inputs/outputs
3. Export at 2400x1600px (2x for retina)
4. Compress to WebP

### Tools
- **Screenshot:** macOS (Cmd+Shift+4), Windows (Win+Shift+S), Shottr app
- **Design:** Figma (free), Canva Pro, Adobe XD
- **Compression:** https://squoosh.app/ or `cwebp` command

### Step-by-Step

**1. Create the image:**
```bash
# If using existing screenshot
open ~/Desktop/prompt-template-screenshot.png

# Resize to correct dimensions (ImageMagick)
convert screenshot.png -resize 1200x800 prompt-template.png
```

**2. Convert to WebP:**
```bash
# Using cwebp (install: brew install webp)
cwebp -q 85 prompt-template.png -o prompt-template.webp

# Create JPG fallback
convert prompt-template.png -quality 85 prompt-template.jpg
```

**3. Add to project:**
```bash
# Create directory if it doesn't exist
mkdir -p static/images/demo

# Copy files
cp prompt-template.webp static/images/demo/
cp prompt-template.jpg static/images/demo/
```

**4. Update component:**

Edit `src/lib/components/ProductDemo.svelte` or pass props to it:
```svelte
<!-- In Hero.svelte -->
<ProductDemo
  imageSrc="/images/demo/prompt-template.webp"
  imageAlt="AI prompt template with context variables and structured output"
  annotations={[
    {
      position: 'top-left',
      text: '{{user_context}} variables',
      delay: 300
    },
    {
      position: 'center',
      text: 'JSON output schema',
      delay: 600
    },
    {
      position: 'bottom-right',
      text: 'Error recovery logic',
      delay: 900
    }
  ]}
/>
```

**5. Test:**
```bash
npm run dev
# Open http://localhost:5173
# Scroll to Hero section
# Verify image loads and annotations align correctly
```

### Annotation Positioning

Adjust annotation `position` prop to match your image:
- `top-left` - Upper left quadrant
- `top-right` - Upper right quadrant
- `center` - Dead center
- `bottom-left` - Lower left quadrant
- `bottom-right` - Lower right quadrant

You can customize positions in `ProductDemo.svelte` at line 73-79:
```svelte
const positionClasses = {
  'top-left': 'top-4 left-4 md:top-8 md:left-8',
  'custom-position': 'top-12 left-24 md:top-16 md:left-32',  // Add custom
  // ... other positions
};
```

---

## 2. Project Case Studies

### What It Is
The expanded content in clickable project cards showing Problem → Solution → Results.

### Current State
Sample data for 3 projects (Repurpose AI, FeeCalc, Checklist Wizard) with placeholder case study details.

### What You Need to Prepare

For each featured project, gather:
1. **Problem Statement** - What pain point did the client have?
2. **Your Solution** - How did you solve it (tools, approach, techniques)?
3. **Quantified Results** - Metrics, time saved, revenue impact
4. **Tech Stack** - Actual tools/platforms used

### Template Format

```json
{
  "problem": "2-3 sentences describing the SPECIFIC challenge. Include business context and why it mattered. Avoid generic pain points.",
  "solution": "2-3 sentences explaining YOUR approach. Mention key techniques, tools, and what made it work. Focus on methodology.",
  "results": "1-2 sentences with NUMBERS. '40% time saved', '$50k revenue increase', '10 hours/week reclaimed'. Include short client quote if available.",
  "techStack": ["Actual", "Tools", "You", "Used", "Claude API", "n8n", "etc"]
}
```

### Step-by-Step

**1. Create a working document:**

Open `dev/project-case-studies-draft.md` (create if needed):
```markdown
## Project 1: Repurpose AI

**Problem:**
Content creator spent 4 hours manually adapting each blog post for Twitter, LinkedIn, and Instagram. Inconsistent posting schedule led to declining engagement. Needed automation that maintained brand voice.

**Solution:**
Built n8n workflow using Claude API with custom prompts for each platform. Created voice guidelines document that system references for every output. Integrated scheduling via Buffer API.

**Results:**
Reduced repurposing time from 4 hours to 15 minutes. Client increased posting frequency from 2x/week to daily across 3 platforms. Engagement up 35% in first month. "Finally consistent without burning out" - Client testimonial

**Tech Stack:**
- Claude 3.5 Sonnet API
- n8n (self-hosted)
- Buffer API
- Google Sheets (content queue)

---

## Project 2: [Your next project]
...
```

**2. Transfer to JSON:**

Edit `src/lib/data/projects.json`:
```json
{
  "id": 1,
  "name": "Repurpose AI",
  "category": "Content Automation",
  "tagline": "One idea, every platform, automatically",
  "description": "Turns one long-form idea into multi-platform content + scheduled posts automatically.",
  "tags": ["AI", "Content", "Automation"],
  "featured": true,

  "problem": "Content creator spent 4 hours manually adapting each blog post for Twitter, LinkedIn, and Instagram. Inconsistent posting schedule led to declining engagement. Needed automation that maintained brand voice.",

  "solution": "Built n8n workflow using Claude API with custom prompts for each platform. Created voice guidelines document that system references for every output. Integrated scheduling via Buffer API.",

  "results": "Reduced repurposing time from 4 hours to 15 minutes. Client increased posting frequency from 2x/week to daily across 3 platforms. Engagement up 35% in first month.",

  "techStack": ["Claude 3.5 Sonnet API", "n8n", "Buffer API", "Google Sheets"]
}
```

**3. Test:**
```bash
npm run dev
# Navigate to Projects section
# Click "View details" on a project card
# Verify all fields display correctly
# Check for text overflow or layout issues
```

### Writing Tips

**Problem Section:**
- Start with the pain ("Client was spending...")
- Add business context ("leading to...")
- Be specific, not generic

**Solution Section:**
- Lead with your approach ("Built X using Y")
- Mention 2-3 key tools
- Highlight what made it unique

**Results Section:**
- Start with the biggest number
- Include 2-3 metrics
- Add short client quote if available (5-10 words)

**Tech Stack:**
- List 4-6 tools max
- Be specific (not "AI" but "Claude 3.5 Sonnet API")
- Order by importance

---

## 3. Use Case Content

### What It Is
The tabbed section showing different use cases for Solopreneurs, Agencies, and SaaS Teams.

### Current State
Generic content for each persona with placeholder benefits and examples.

### What You Need to Prepare

For each persona (Solopreneurs, Agencies, SaaS):
1. **Benefits** - 4 specific advantages for this persona
2. **Example Prompts** - 3 real prompt templates you've built
3. **Best For** - One-sentence target description

### Template Format

```json
{
  "id": "solopreneurs",
  "title": "For Solopreneurs",
  "headline": "Specific outcome (e.g., 'Reclaim 10+ hours per week')",
  "description": "One-liner value prop in their language",
  "benefits": [
    "Specific benefit using their pain points",
    "Another outcome-focused benefit",
    "Third benefit addressing common objection",
    "Fourth benefit showing scope"
  ],
  "examplePrompts": [
    {
      "name": "Real Template Name You Use",
      "description": "Plain English: what it does and why it helps"
    }
  ],
  "bestFor": "Specific description of who this helps most"
}
```

### Step-by-Step

**1. Research your past clients:**

Create `dev/use-case-research.md`:
```markdown
## Solopreneurs I've Worked With

**Common Pain Points:**
- Drowning in admin tasks
- Can't afford full-time VA
- Need to focus on revenue work
- Content repurposing takes too long

**Prompts I've Built for Them:**
1. Meeting Notes → Follow-up Email Draft
2. Customer Review → Social Media Post
3. Long-form Article → Twitter Thread

**Typical Results:**
- 10-15 hours/week saved
- More consistent content output
- Less decision fatigue

---

## Agencies I've Worked With
...
```

**2. Update JSON file:**

Edit `src/lib/data/use-cases.json`:
```json
{
  "id": "solopreneurs",
  "title": "For Solopreneurs",
  "headline": "Reclaim 10+ hours per week",  // From research
  "description": "Turn repetitive tasks into automated workflows while maintaining your personal touch.",
  "benefits": [
    "Automate content repurposing across platforms",  // From pain points
    "Build customer research systems that run themselves",
    "Create follow-up sequences without hiring a VA",
    "Generate on-brand social posts in minutes"
  ],
  "examplePrompts": [
    {
      "name": "Meeting-to-Action-Items",  // From your actual templates
      "description": "Converts call transcripts into follow-up tasks and email drafts"
    },
    {
      "name": "Review-to-Social-Post",
      "description": "Transforms customer reviews into shareable social media content"
    },
    {
      "name": "Article-to-Thread",
      "description": "Breaks down long-form content into engaging Twitter/LinkedIn threads"
    }
  ],
  "bestFor": "Solo operators drowning in admin work who need to focus on revenue-generating activities."
}
```

**3. Repeat for other personas:**
- **Agencies:** Scale client work, standardize deliverables, reduce revisions
- **SaaS Teams:** Speed up documentation, automate support categorization, extract feature requests

**4. Test:**
```bash
npm run dev
# Navigate to Use Cases section
# Click each tab (Solopreneurs, Agencies, SaaS)
# Verify content reads naturally
# Check for consistency in tone
```

### Writing Tips

**Headlines:**
- Use numbers ("10+ hours", "3x faster")
- Focus on outcomes, not methods
- Keep under 6 words

**Benefits:**
- Start with action verb
- Be specific, not generic
- Address real pain points from your experience

**Example Prompts:**
- Use actual names from your work
- Describe in plain English (no jargon)
- Focus on the transformation (input → output)

---

## Quick Reference Checklist

### Before You Start
- [ ] Review all your past client projects
- [ ] Identify 3-5 best case studies
- [ ] Gather any client testimonials
- [ ] Screenshot or create mockup of best prompt template
- [ ] List all tools/platforms you've actually used

### Content Creation
- [ ] Create product demo image (1200x800px)
- [ ] Write 3 project case studies (problem/solution/results)
- [ ] Document 9 example prompt templates (3 per persona)
- [ ] List specific benefits for each persona
- [ ] Gather tech stack details

### Implementation
- [ ] Add images to `static/images/demo/`
- [ ] Update `projects.json` with case studies
- [ ] Update `use-cases.json` with real examples
- [ ] Test all interactive elements
- [ ] Verify responsive design (mobile/desktop)
- [ ] Check for typos and grammar

### Validation
- [ ] Run `npm run check` (0 errors)
- [ ] Run `npm run build` (succeeds)
- [ ] Manual testing in Chrome
- [ ] Manual testing in Safari
- [ ] Click all "View details" buttons
- [ ] Tab through all use cases
- [ ] Verify animation quality

---

## File Locations Quick Reference

```
static/images/demo/
├── prompt-template.webp  [ADD THIS]
├── prompt-template.jpg   [ADD THIS - fallback]

src/lib/data/
├── projects.json         [EDIT - case studies]
├── use-cases.json        [EDIT - persona content]

src/lib/components/
├── ProductDemo.svelte    [REVIEW - annotation positions]
├── Projects.svelte       [NO CHANGES]
├── UseCases.svelte       [NO CHANGES]
```

---

## Common Issues & Solutions

**Issue:** Image doesn't load in Hero
- **Check:** File path is `/images/demo/prompt-template.webp` (no `static/` prefix)
- **Check:** File exists in `static/images/demo/`
- **Solution:** Verify file path and rebuild

**Issue:** Annotations don't align with image
- **Check:** Image aspect ratio is 3:2 (1200x800)
- **Solution:** Adjust `position` prop or customize `positionClasses`

**Issue:** Text too long, card layout breaks
- **Check:** Problem/Solution/Results fields are 2-3 sentences max
- **Solution:** Edit JSON to trim content

**Issue:** Use case content reads awkwardly
- **Check:** Benefits use client language, not technical jargon
- **Solution:** Rewrite from client perspective

---

## Need Help?

**Resources:**
- Example case study format: See current `projects.json` entries
- Writing templates: `dev/project-case-studies-draft.md` (create from scratch)
- Image specs: `dev/mockup-specifications.md` (to be created)

**Testing Commands:**
```bash
npm run dev          # Start dev server
npm run check        # Verify types
npm run build        # Test production build
```

**Rollback if Needed:**
```bash
# Revert changes to a file
git checkout HEAD -- src/lib/data/projects.json

# Restore original placeholder
git checkout HEAD -- src/lib/data/use-cases.json
```
