# LinkedIn Project Media Guidelines

**Purpose:** Technical specifications and best practices for creating high-quality project media.

---

## Image Specifications

### Primary Screenshot (Hero/Main View)

**Dimensions:** 1200 x 675 pixels (16:9 aspect ratio)
**File Size:** <500 KB (compress for fast loading)
**Format:** PNG (for UI screenshots) or JPEG (for photos/realistic images)
**File Name:** `[project-name]-hero-desktop.png` (descriptive, not IMG_1234.png)

**What to Capture:**
- **Landing pages:** Above-the-fold content (headline, CTA, hero image)
- **Web apps:** Main dashboard or primary feature screen
- **Tools:** Before/after comparison or key workflow
- **APIs/Libraries:** Code example or integration diagram

**Best Practices:**
- Capture at 2400x1350 (2x size), then scale down for sharpness
- Disable browser extensions/dev tools before screenshot
- Use incognito mode to avoid cookies/personalization
- Ensure text is readable at thumbnail size (LinkedIn compresses)
- Remove sensitive data (real email addresses, API keys, personal info)

---

### Secondary Screenshots

**Mobile Responsive View**
- **Dimensions:** 800 x 600 pixels (4:3 ratio)
- **Viewport:** Capture at 375x667 (iPhone 8/SE) or 390x844 (iPhone 14)
- **Purpose:** Shows mobile optimization
- **File Name:** `[project-name]-mobile-view.png`

**Feature Highlight**
- **Dimensions:** 1200 x 675 pixels (16:9)
- **Content:** Key feature, metrics dashboard, or unique functionality
- **Purpose:** Demonstrates value beyond homepage
- **File Name:** `[project-name]-feature-[feature-name].png`

**Performance/Metrics**
- **Dimensions:** 1200 x 675 pixels (16:9)
- **Content:** Lighthouse report, analytics dashboard, benchmark results
- **Purpose:** Quantifies technical achievement
- **File Name:** `[project-name]-performance.png`

---

## Tools for Screenshot Creation

### Automated (Playwright MCP)

**Best for:** Live sites, consistent captures, batch processing

**Usage:**
```javascript
// Navigate to project URL
await page.goto('https://your-project.com');

// Resize for desktop screenshot
await page.setViewportSize({ width: 1200, height: 675 });

// Capture screenshot
await page.screenshot({
  path: 'hero-desktop.png',
  fullPage: false,  // Viewport only
  type: 'png'
});

// Resize for mobile screenshot
await page.setViewportSize({ width: 375, height: 667 });
await page.screenshot({
  path: 'mobile-view.png',
  fullPage: true,  // Full scrollable page
  type: 'png'
});
```

**Pros:**
- Consistent results
- Exact dimensions guaranteed
- Can capture authenticated pages
- Automated across multiple pages

**Cons:**
- Requires live URL
- May miss hover states or animations
- Needs Playwright setup

---

### Manual Screenshot Tools

**macOS:**
- **Cmd + Shift + 4:** Select area to capture
- **Cmd + Shift + 5:** Screenshot controls (timer, options)
- **Preview app:** Crop, resize, annotate

**Windows:**
- **Win + Shift + S:** Snipping tool (select area)
- **Snip & Sketch:** Annotation and editing
- **Paint/Photoshop:** Resize and optimize

**Third-Party Tools:**
- **Shottr** (macOS): Annotations, OCR, scrolling screenshots
- **ShareX** (Windows): Advanced capture, auto-upload
- **Greenshot** (Windows/Mac): Lightweight, fast
- **CleanShot X** (macOS): Professional annotations, cloud upload

---

### Browser Extensions

**Full Page Screenshot:**
- **Chrome:** GoFullPage, Awesome Screenshot
- **Firefox:** Built-in (Cmd/Ctrl + Shift + S)
- **Safari:** Developer tools → Screenshot

**Responsive Testing:**
- **Chrome DevTools:** Cmd/Ctrl + Shift + M (device toolbar)
- **Responsively App:** Test multiple sizes simultaneously
- **LambdaTest:** Cross-browser screenshots

---

## Architecture Diagrams

### When to Include

**Required for:**
- Complex systems (microservices, event-driven, distributed)
- Developer tools/libraries (showing integration flow)
- Automation workflows (multi-step processes)

**Optional for:**
- Simple landing pages (unless architecture is unique selling point)
- Straightforward CRUD apps

---

### Tools for Diagram Creation

**Quick & Easy:**
- **Excalidraw** (https://excalidraw.com) - Hand-drawn style, free
- **draw.io / diagrams.net** - Free, professional, many templates
- **Whimsical** - Clean, modern, paid but has free tier

**Code-Based:**
- **Mermaid** - Text-to-diagram, version control friendly
- **PlantUML** - UML diagrams from text
- **Graphviz** - DOT language for graphs

**Professional:**
- **Figma** - Design tool, great for polished diagrams
- **Lucidchart** - Business-focused, collaboration features
- **OmniGraffle** (macOS) - Advanced diagramming

---

### Diagram Best Practices

**Content:**
- **Show flow, not implementation:** User → API → Database (not specific classes/functions)
- **Label clearly:** Use plain English, not internal code names
- **Limit complexity:** 5-7 boxes maximum for LinkedIn (save details for blog)
- **Highlight uniqueness:** Call out what makes your architecture different

**Visual:**
- **Use consistent shapes:** Rectangles for services, cylinders for databases, clouds for external APIs
- **Color-code by layer:** Frontend (blue), Backend (green), Data (purple), External (gray)
- **Add annotations:** Short explanations for non-obvious connections
- **Keep readable at thumbnail size:** Test at 400px wide

**Example Architecture (Mermaid):**
```mermaid
graph LR
    A[User] --> B[SvelteKit Frontend]
    B --> C[API Routes]
    C --> D[Supabase Database]
    C --> E[Resend Email API]
    B --> F[Vercel Edge CDN]

    style B fill:#3b82f6
    style C fill:#10b981
    style D fill:#8b5cf6
    style E fill:#6b7280
    style F fill:#6b7280
```

---

## Before/After Comparisons

### When to Use

**Effective for:**
- Automation tools (manual process → automated)
- Performance improvements (old site → new site)
- UI redesigns (legacy interface → modern interface)
- Workflow optimizations (complex steps → simplified flow)

---

### Comparison Formats

**Side-by-Side:**
- Split image: Left = Before, Right = After
- Include labels/arrows to show transformation
- Use red (before) and green (after) for clarity

**Slider/Overlay:**
- Interactive comparison (if posting as article, not just project)
- Shows gradual transformation

**Metrics Table:**
- Structured data comparison:
  ```
  | Metric           | Before  | After   | Change  |
  |------------------|---------|---------|---------|
  | Load Time        | 4.2s    | 1.3s    | -69%    |
  | Bundle Size      | 850 KB  | 245 KB  | -71%    |
  | Lighthouse Score | 62      | 95      | +53%    |
  ```

**Narrative Infographic:**
- Combine visuals + text + metrics
- Tools: Canva, Figma, Visme
- Example: Timeline showing problem → solution → results

---

## Image Optimization

### Compression Tools

**Online (Free):**
- **Squoosh** (https://squoosh.app) - Google tool, best quality/size ratio
- **TinyPNG** (https://tinypng.com) - Excellent for PNG compression
- **Compressor.io** - Supports JPG, PNG, GIF, SVG

**Command Line:**
```bash
# Install imagemagick and webp tools
brew install imagemagick webp

# Resize and compress PNG
convert input.png -resize 1200x675 -quality 85 output.png

# Convert to WebP (smaller file size)
cwebp -q 85 input.png -o output.webp

# Batch optimize all PNGs in directory
find . -name "*.png" -exec convert {} -quality 85 {} \;
```

**Photoshop/GIMP:**
- Export for Web: PNG-8 with reduced colors or JPEG at 80-85% quality
- Test different formats to find smallest file size with acceptable quality

---

### Quality Targets

**File Size:**
- **Primary screenshot:** <500 KB (ideal: 200-300 KB)
- **Secondary screenshots:** <300 KB
- **Diagrams:** <200 KB (simpler content compresses better)

**Quality Settings:**
- **PNG:** Use PNG-24 for screenshots with gradients, PNG-8 for flat UI
- **JPEG:** 80-85% quality (sweet spot for file size vs. quality)
- **WebP:** 85% quality (30-40% smaller than equivalent JPEG)

**If File Too Large:**
1. Reduce dimensions (1200x675 is ideal, but 900x506 is acceptable)
2. Lower quality setting (test at 75%, 70%, 65% until acceptable)
3. Convert PNG → JPEG (if no transparency needed)
4. Crop unnecessary whitespace

---

## Annotation Best Practices

### When to Annotate

**Effective for:**
- Highlighting specific features on complex screenshots
- Explaining non-obvious elements
- Guiding viewer's attention to key areas

**Avoid for:**
- Simple, self-explanatory screenshots
- Already labeled UI elements
- Over-annotating (cluttered = unprofessional)

---

### Annotation Styles

**Arrows:**
- Point to specific UI elements
- Use consistent style (same color, thickness)
- Avoid crossing arrows (confusing)

**Callout Boxes:**
- Short labels (3-5 words max)
- Semi-transparent background for readability
- Position outside screenshot boundary when possible

**Numbers/Letters:**
- Sequential markers (1, 2, 3) for step-by-step flow
- Match with caption text: "① Upload content → ② AI processes → ③ Download results"

**Color Coding:**
- Green: Positive improvements
- Red: Problems solved
- Blue: Key features
- Yellow: Highlights/emphasis

---

### Tools for Annotation

**Quick & Simple:**
- **macOS Preview:** Built-in markup tools (Cmd + Shift + A)
- **Windows Snip & Sketch:** Basic drawing/text
- **Shottr (macOS):** Advanced annotations, blur sensitive data

**Professional:**
- **Figma:** Precise positioning, reusable components
- **Sketch (macOS):** Design-focused annotations
- **Photoshop:** Full control, layer-based editing

**Browser-Based:**
- **Canva:** Easy drag-and-drop annotations
- **Photopea:** Photoshop alternative (free)
- **Pixlr:** Quick edits and overlays

---

## Video/GIF Guidelines (Advanced)

### When to Use Video

**Effective for:**
- Interactive features (drag-and-drop, animations)
- Multi-step workflows (showing full process)
- Real-time results (typing → AI output)

**Not ideal for:**
- Static content (landing page screenshots work better)
- Slow processes (long waiting = viewer drop-off)
- Large file sizes (LinkedIn compresses heavily)

---

### Video Specifications

**Format:** MP4 (H.264 codec)
**Dimensions:** 1920x1080 (1080p) or 1280x720 (720p)
**Duration:** 15-60 seconds (shorter = higher completion rate)
**File Size:** <200 MB (LinkedIn limit)
**Aspect Ratio:** 16:9 (landscape) or 1:1 (square for mobile)

**Tools:**
- **Loom:** Quick screen recordings with webcam overlay
- **ScreenFlow (macOS):** Professional editing
- **OBS Studio:** Free, powerful screen capture
- **QuickTime (macOS):** Built-in, simple

---

### GIF Specifications

**Dimensions:** 800x600 maximum (keep file size down)
**Duration:** 3-10 seconds (looping recommended)
**File Size:** <5 MB (LinkedIn may not accept larger)
**Frame Rate:** 15-20 FPS (30 FPS = huge file)

**Tools:**
- **GIPHY Capture (macOS):** Easy screen-to-GIF
- **ScreenToGif (Windows):** Free, feature-rich
- **Gifski:** Best quality compression
- **ezgif.com:** Online converter and optimizer

**When to Choose GIF over Video:**
- Simple loops (button click, hover effect)
- Under 5 seconds duration
- No audio needed
- Needs to autoplay (GIFs autoplay, videos don't always)

---

## Media Upload Best Practices

### LinkedIn Media Manager

**Supported Formats:**
- Images: JPG, PNG, GIF (first frame only)
- Documents: PDF, PPT, PPTX, DOC, DOCX
- Videos: MP4 (via native upload or YouTube/Vimeo embed)

**Upload Process:**
1. Click "Add media" in project editor
2. Select file from computer or paste URL
3. LinkedIn auto-compresses (expect some quality loss)
4. Add descriptive alt text for accessibility

**Alt Text Guidelines:**
- Describe what's shown, not what it means
- "Screenshot of SvelteKit landing page hero section" NOT "My beautiful website"
- Include key visible text (useful for screen readers and SEO)
- 100-125 characters recommended

---

### File Naming Convention

**Format:** `[project-name]-[content-type]-[detail].extension`

**Examples:**
- `prompt-pack-hero-desktop.png`
- `repurpose-ai-workflow-diagram.png`
- `feecalc-mobile-responsive.png`
- `checklist-wizard-before-after.jpg`

**Why This Matters:**
- LinkedIn may index image filenames for search
- Organized files easier to manage locally
- Descriptive names = easier to find later

---

## Accessibility Considerations

### Alt Text Requirements

**LinkedIn Projects:**
- Always add alt text to uploaded images
- Describe visible content objectively
- Include text visible in image (headlines, button labels)
- Keep concise (100-125 chars)

**Example:**
- ❌ "My project screenshot"
- ✅ "SvelteKit landing page showing headline '50 Prompt Templates' and green CTA button"

---

### Color Contrast

**For Diagrams/Annotations:**
- Ensure text is readable against background (4.5:1 contrast ratio minimum)
- Use tools like WebAIM Contrast Checker
- Avoid red/green only for differentiation (colorblind accessibility)

---

### Font Size in Screenshots

**Minimum Readable Size:**
- Body text: 14px at full resolution (remains legible when LinkedIn compresses)
- Headlines: 24px+
- Annotations: 16px+

**Test:**
- View screenshot at 400px wide (typical thumbnail size)
- If you can't read text, increase font size before capturing

---

## Quality Checklist

Before uploading media to LinkedIn:

**Visual Quality:**
- [ ] Image is sharp (not blurry or pixelated)
- [ ] Text is readable at thumbnail size
- [ ] No sensitive data visible (emails, API keys, personal info)
- [ ] Consistent branding (if applicable)

**Technical:**
- [ ] File size <500 KB
- [ ] Dimensions correct (1200x675 or specified)
- [ ] Descriptive filename (not IMG_1234.png)
- [ ] Alt text added (100-125 characters)

**Content:**
- [ ] Relevant to project description
- [ ] Shows key value proposition
- [ ] Professional appearance (no messy backgrounds, cluttered UI)
- [ ] Up-to-date (not outdated screenshots if project evolved)

---

This guide ensures your LinkedIn project media is professional, optimized, and effective at communicating value.
