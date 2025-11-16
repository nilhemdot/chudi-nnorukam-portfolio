# Figma Product Demo Mockup Guide
**Purpose:** Create a professional prompt template mockup for the Hero section

---

## Mockup Specifications

**Dimensions:** 1200x800px (3:2 aspect ratio)
**Export:** WebP @ 85% quality + JPG fallback
**Content:** Real AI prompt template showing actual structure

---

## Mockup Content Structure

### Section 1: Header/Title (Top)
```
PROMPT TEMPLATE: Customer Research Analyzer
Version: 2.1 | Last Updated: Nov 2024
```

### Section 2: Context Variables (Top-Left - Annotation Point 1)
```markdown
## USER INPUTS
{{user_goal}}: [What user wants to learn]
{{industry}}: [Target industry/niche]
{{data_source}}: [Reviews, interviews, surveys]
{{output_format}}: [Report, bullets, insights]
```

**Annotation:** "{{User context variables}}" or "Dynamic inputs"

### Section 3: Prompt Body (Center - Annotation Point 2)
```markdown
## SYSTEM PROMPT
You are an expert customer research analyst. Analyze the provided
{{data_source}} to extract actionable insights for {{industry}}.

Focus on:
- Pain points mentioned 3+ times
- Desired outcomes and goals
- Language patterns and terminology
- Objections and concerns

## OUTPUT FORMAT
Return results as {{output_format}} with:
{
  "top_pain_points": [
    {"pain": "string", "frequency": number, "severity": "high|medium|low"}
  ],
  "common_goals": ["string"],
  "voice_patterns": {
    "phrases": ["string"],
    "tone": "string"
  }
}
```

**Annotation:** "Structured output format" or "JSON response schema"

### Section 4: Error Handling (Bottom-Right - Annotation Point 3)
```markdown
## VALIDATION RULES
- Min 100 words in {{data_source}}
- Max 5000 words processed
- If < 3 pain points found: flag as "insufficient_data"
- If {{output_format}} invalid: default to JSON

## ERROR RESPONSES
{
  "error": "insufficient_data",
  "message": "Need at least 3 distinct pain points",
  "suggestions": ["Add more customer feedback", "Try different data source"]
}
```

**Annotation:** "Error handling logic" or "Validation & fallbacks"

---

## Figma Design Steps

### Step 1: Create New File
1. Go to Figma.com (free account)
2. Create new design file
3. Set frame size: 1200 x 800 (Desktop)
4. Name frame: "Prompt Template Mockup"

### Step 2: Background & Container
1. Add rectangle (1200x800) - Fill: `#F8FAFC` (slate-50)
2. Add inner rounded rectangle (1100x720) - Fill: `#FFFFFF`
3. Border: 2px solid `#E2E8F0` (slate-200)
4. Shadow: Drop shadow, Y:8, Blur:24, Color: `#00000010`

### Step 3: Add Content

**Header Section:**
- Text: "PROMPT TEMPLATE: Customer Research Analyzer"
- Font: Inter Bold, 24px, Color: `#0F172A` (slate-900)
- Subtitle: "Version: 2.1 | Last Updated: Nov 2024"
- Font: Inter Regular, 14px, Color: `#64748B` (slate-500)

**Context Variables Section:**
- Background: `#F1F5F9` (slate-100)
- Border-left: 4px solid `#3B82F6` (blue-500)
- Padding: 16px
- Text: Monospace font (Fira Code or Monaco), 13px
- Color: `#1E293B` (slate-800)

**Prompt Body Section:**
- Markdown-style headers: `#0F172A`, 16px, Bold
- Code block background: `#1E293B` (slate-800)
- Code text: `#E2E8F0` (slate-200), Fira Code, 12px
- Syntax highlighting:
  - Keys: `#60A5FA` (blue-400)
  - Strings: `#34D399` (green-400)
  - Numbers: `#F59E0B` (amber-500)

**Error Handling Section:**
- Background: `#FEF2F2` (red-50)
- Border: 1px solid `#FCA5A5` (red-300)
- Heading color: `#DC2626` (red-600)
- Code: Same as above

### Step 4: Add Annotation Callouts

**Design Pattern for Annotations:**
- Small circle: 8px, Fill: `#0F172A`
- Line to annotation: 2px stroke, `#0F172A`
- Annotation box:
  - Background: `#0F172A`
  - Text: Inter Semibold, 13px, White
  - Padding: 8px 12px
  - Border-radius: 6px
  - Shadow: Y:4, Blur:12, `#00000020`

**Position Annotations:**
1. Top-Left → "{{User context variables}}" pointing to context section
2. Center → "Structured output format" pointing to JSON schema
3. Bottom-Right → "Error handling logic" pointing to validation section

### Step 5: Polish & Details

**Add subtle grid pattern (optional):**
1. Create 40x40 rectangle
2. Stroke: 1px, `#E2E8F0`
3. Duplicate to create grid
4. Opacity: 5%
5. Place behind white container

**Add icons/badges:**
- "AI" badge next to title
- Code syntax icons (< >, {})
- Status indicator (green dot for "active")

---

## Color Palette Reference

```
Background:     #F8FAFC  (slate-50)
Container:      #FFFFFF  (white)
Border:         #E2E8F0  (slate-200)
Text Primary:   #0F172A  (slate-900)
Text Secondary: #64748B  (slate-500)
Code BG:        #1E293B  (slate-800)
Code Text:      #E2E8F0  (slate-200)
Accent:         #3B82F6  (blue-500)
Error BG:       #FEF2F2  (red-50)
Error Border:   #FCA5A5  (red-300)
```

---

## Alternative: Quick Mockup Template

If you want to skip Figma design, use this simpler approach:

### Screenshot Method
1. Open VS Code or Notion
2. Create document with the content above
3. Use a code theme with good syntax highlighting
4. Screenshot at 2400x1600 (2x resolution)
5. Crop to 1200x800 in Preview/Photoshop
6. Overlay annotations in Figma/Canva

---

## Export Settings

**From Figma:**
1. Select frame
2. Export settings:
   - Format: PNG
   - Scale: 2x (for retina)
   - Export as: `prompt-template-mockup@2x.png`

**Convert to WebP:**
```bash
# Install cwebp (if needed)
brew install webp

# Convert
cwebp -q 85 prompt-template-mockup@2x.png -o prompt-template.webp

# Create JPG fallback
sips -s format jpeg prompt-template-mockup@2x.png --out prompt-template.jpg -s formatOptions 85
```

**Or use online tool:**
- https://squoosh.app/ (recommended)
- Upload PNG
- Select WebP format, quality 85
- Download
- Repeat for JPG

---

## Add to Project

```bash
# Create directory
mkdir -p static/images/demo

# Copy files
cp ~/Downloads/prompt-template.webp static/images/demo/
cp ~/Downloads/prompt-template.jpg static/images/demo/

# Verify
ls -lh static/images/demo/
```

**Update ProductDemo component:**

No code changes needed! The component already looks for:
- `/images/demo/prompt-template.webp` (primary)
- `/images/demo/prompt-template.jpg` (fallback)

Just rebuild and the new image will appear:
```bash
npm run build
npm run preview
# Or push to deploy
git add static/images/demo/
git commit -m "Add real product demo screenshot"
git push
```

---

## Example Prompt Templates to Showcase

If you want to show a different prompt type:

**Option 1: Content Repurposer**
- Input: Long-form article
- Output: Twitter thread + LinkedIn post + email
- Shows multi-format transformation

**Option 2: Meeting Notes Analyzer**
- Input: Call transcript
- Output: Action items + follow-up email + summary
- Shows structured extraction

**Option 3: Customer Review Synthesizer**
- Input: Multiple reviews
- Output: Themes + sentiment + feature requests
- Shows aggregation and analysis

**Current Choice (Customer Research):**
Best for showing professional AI systems work with clear business value.

---

## Need Help?

**Stuck on Figma?**
- Tutorial: https://help.figma.com/hc/en-us/articles/360038746534
- Templates: Search "documentation template" in Figma community
- Alternative: Use Canva instead (easier UI)

**Need actual prompt template content?**
Let me know which type of prompt you want to showcase and I can provide the exact markdown/code to put in the mockup.

**Image export issues?**
- File too large? Use squoosh.app to compress
- Wrong dimensions? Use Preview app → Tools → Adjust Size
- Quality too low? Export at 2x from Figma
