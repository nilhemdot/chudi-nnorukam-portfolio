# Portfolio Revamp Implementation Plan
**Project:** prompt-pack-landing
**Status:** Lab 1 Baseline → Production-Ready Portfolio
**Start Date:** 2025-11-15
**Estimated Timeline:** 14 hours over 3 days
**Readiness Score:** 35/100 → 90+/100

---

## 1. Executive Summary

Transform Lab 1 scaffold into a production-ready portfolio landing page for Chudi Nnorukam (AI Systems Architect) by systematically implementing 9 components, 7 data files, and 2 API routes from brand-profile.md content. The project has excellent technical foundations (TypeScript strict, clean build, zero debt) but requires complete content implementation following SSR-safe Svelte 5 patterns. Previous Labs 2-7 implementation failed due to client-side imports breaking SSR—this plan enforces strict SSR compatibility checks at every component. Success measured by: working localhost, production deployment, Lighthouse ≥85/90, and zero console errors.

**Key Phases:**
1. Foundation: Data layer extraction from brand-profile.md (2h)
2. Core UI: Hero, About, Experience with Svelte MCP validation (3h)
3. Projects: Replace testimonials with real portfolio (1.5h)
4. Conversion: Benefits, Offer, Contact forms (2h)
5. Infrastructure: Footer, Analytics, polish (1h)
6. Backend: API routes with Supabase + Resend (3h)
7. Production: Testing, assets, deployment (1.5h)

**Timeline:** 14 hours (3 days × 4-5h/day)

**Success Metrics:**
- ✅ `npm run build`: SUCCESS
- ✅ `npm run check`: 0 errors
- ✅ Localhost HTTP 200, all 9 components visible
- ✅ Production matches localhost exactly
- ✅ Lighthouse Performance ≥85, Accessibility ≥90
- ✅ Content matches brand-profile.md verbatim
- ✅ Zero SSR errors (no client-side imports)

---

## 2. Risk Analysis

### CRITICAL RISK: SSR Breakage (Previous Failure Mode)

**History:** Commits 863eec1–01772c1 all broke with HTTP 500 errors due to:
```typescript
// ❌ FORBIDDEN - breaks SSR
import { goto } from '$app/navigation';  // Module-level client-only import

// ✅ CORRECT - SSR-safe
import { browser } from '$app/environment';
import { goto } from '$app/navigation';

function handleClick() {
  if (browser) {
    goto('/somewhere');
  }
}
```

**Root Cause:** Client-side APIs imported at module level cause server-side rendering to crash.

**Mitigation Strategy:**
1. **CHECKPOINT 1 (Before Every Component):** Fetch Svelte MCP docs for component pattern
2. **CHECKPOINT 2 (Pre-Implementation):** Verify SSR compatibility of imports
3. **CHECKPOINT 3 (After Every 2 Components):** Test localhost for HTTP 500 errors
4. **Mandatory Imports Review:**
   - ❌ NEVER: `$app/navigation` (goto, pushState, replaceState) at module level
   - ❌ NEVER: `$app/stores` (page, navigating, updated) at module level
   - ✅ ALWAYS: Wrap in `browser` checks or use `onMount`
   - ✅ ALWAYS: Use Svelte 5 runes (`$state`, `$derived`, `$effect`) correctly

**Detection Protocol:**
```bash
# After each component, immediately run:
npm run dev &
sleep 3
curl -I http://localhost:5173  # Must return 200, not 500
pkill -f "vite dev"
```

### Component Complexity Risks

**High Complexity (3-4 hours each):**
- **Projects.svelte** (carousel/grid with filtering)
  - Mitigation: Use Context7 for Tailwind patterns, Svelte MCP for transitions
  - Test: Verify touch/mouse events work in both SSR and CSR
- **Analytics.svelte** (GTM integration)
  - Mitigation: Use `browser` check, no console.logs, proper TypeScript types
  - Test: Verify dataLayer pushes work without errors

**Medium Complexity (1-2 hours each):**
- **Experience.svelte** (timeline with animations)
  - Mitigation: Use Svelte transitions, not external libraries
- **About.svelte** (profile photo + stats sidebar)
  - Mitigation: Lazy load images, verify responsive layout

**Low Complexity (<1 hour each):**
- Hero, Benefits, Offer, Contact, Footer
  - Mitigation: Standard form handling, no special risks

### Integration Risks

**Backend Services (Supabase, Resend, Upstash):**
- Risk: Environment variables not configured in Vercel
- Mitigation: Create .env.example, document all vars, test locally first
- Fallback: Log errors gracefully, return user-friendly messages

**Data Extraction from brand-profile.md:**
- Risk: Content format changes require data structure updates
- Mitigation: Define TypeScript types first, validate during extraction
- Test: Import all JSON files, verify no parsing errors

**npm Audit Vulnerabilities (cookie, esbuild):**
- Risk: Update could break build
- Mitigation: Run `npm update` AFTER Phase 1 completion, test build immediately
- Rollback: Revert package-lock.json if build fails

---

## 3. Phase Breakdown

### Phase 1: Foundation - Data Layer Extraction
**Duration:** 2 hours
**Dependencies:** None
**Checkpoint:** CHECKPOINT 0 (Classify: Data extraction), CHECKPOINT 2 (Verify brand-profile.md parsed)

**Tasks:**
1. Create `src/lib/data/` directory
2. Extract content from brand-profile.md into JSON files:
   - `site-config.json` - Global metadata (name, title, description, URLs)
   - `social-links.json` - LinkedIn, Twitter, GitHub, email
   - `projects.json` - 5 projects (Repurpose AI, FeeCalc, Checklist Wizard, AI Review Generator, Blog Case Study)
   - `experience.json` - Work/education timeline (2 entries from brand-profile.md)
   - `skills.json` - 7 skill categories from "Skills & Expertise"
   - `benefits.json` - Value propositions (extracted from "Core Values" + "Voice & Tone")
   - `copy.json` - Hero headline, CTAs, section headers
3. Define TypeScript types for each data structure
4. Create data loader utility: `src/lib/data/index.ts`

**Deliverables:**
- 7 JSON files with validated content
- TypeScript types for all data structures
- Data loader with type-safe imports

**Validation:**
```typescript
// Test import in +page.svelte
import { siteConfig, projects, skills } from '$lib/data';
console.log(siteConfig.name); // "Chudi Nnorukam"
console.log(projects.length); // 5
```

**SSR Safety:** N/A (pure JSON, no client-side code)

**Capability Activation:** None (manual data extraction)

---

### Phase 2: Core Components - Hero, About, Experience
**Duration:** 3 hours (1h per component)
**Dependencies:** Phase 1 (data layer)
**Checkpoint:** CHECKPOINT 1 (Fetch Svelte MCP), CHECKPOINT 3 (Test localhost after each)

#### Component 1: Hero.svelte (1 hour)
**CHECKPOINT 1:** Fetch Svelte MCP docs for component structure, Svelte 5 runes

**Content:**
- Headline: "I design agent-based architectures that turn complex workflows into simple, self-improving systems"
- Subheadline: "AI Systems Architect helping solopreneurs reclaim time through autonomous workflows"
- CTA: "Get 50 Free Prompt Templates" (scroll to Offer section)

**Implementation:**
1. Use Svelte MCP: `list-sections` → identify runes, component patterns
2. Use Svelte MCP: `get-documentation` → fetch $state, $effect, event handling
3. Create component with SSR-safe scroll handler:
   ```typescript
   import { browser } from '$app/environment';

   function scrollToOffer() {
     if (browser) {
       document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
     }
   }
   ```
4. Import `copy.json` for text content
5. Style with Tailwind gradient background

**Validation:**
```bash
npm run dev
curl -I http://localhost:5173  # 200 OK
# Visual: Hero visible, CTA button works
```

**SSR Safety Checklist:**
- [ ] No `goto` imports at module level
- [ ] Scroll handler wrapped in `browser` check
- [ ] Component renders HTML on server (view-source shows content)

---

#### Component 2: About.svelte (1 hour)
**CHECKPOINT 1:** Fetch Svelte MCP docs for image handling, Svelte 5 reactive state

**Content:**
- Profile photo: `/static/images/chudi-profile-800.jpg`
- Bio: From brand-profile.md "Brand Summary"
- Stats sidebar:
  - "60+ Custom Prompt Systems Designed"
  - "5 Micro-SaaS Products Launched"
  - "3 Years AI Systems Experience"

**Implementation:**
1. Use Svelte MCP: `get-documentation section:"images"` → lazy loading patterns
2. Two-column layout (profile left, bio + stats right)
3. Lazy load profile photo with `loading="lazy"`
4. Import `site-config.json` for bio text
5. Responsive: Stack on mobile (<768px)

**Validation:**
```bash
npm run dev
# Visual: Profile photo loads, bio text readable, stats display
# DevTools: Check image lazy-loaded
```

**SSR Safety Checklist:**
- [ ] Image path uses static assets (no external URLs)
- [ ] No client-side image libraries (use native `<img>`)
- [ ] Component renders on server

---

#### Component 3: Experience.svelte (1 hour)
**CHECKPOINT 1:** Fetch Svelte MCP docs for transitions, animations

**Content:**
- Work experience (2 entries from brand-profile.md):
  1. "AI Systems & Micro-SaaS Architect, Freelance Developer" (Jul 2025 - Present)
  2. "AI Prompt Engineer, Self-Employed" (Jan 2023 - Aug 2025)
- Timeline design with connector lines

**Implementation:**
1. Use Svelte MCP: `get-documentation section:"transitions"` → fade/slide patterns
2. Use Context7: `get-library-docs tailwindcss` topic:"timelines" → vertical timeline CSS
3. Import `experience.json`
4. Vertical timeline with fade-in on scroll (intersection observer)
5. Use Svelte 5 `$effect` for scroll animation (SSR-safe)

**Validation:**
```bash
npm run dev
# Visual: Timeline renders, animations work on scroll
# Test: Resize window, verify responsive
```

**SSR Safety Checklist:**
- [ ] Intersection Observer wrapped in `browser` check
- [ ] Timeline renders static HTML on server
- [ ] Animations only activate client-side

---

**CHECKPOINT 3 (End of Phase 2):**
```bash
npm run dev &
sleep 5
curl -I http://localhost:5173  # Must be 200
curl http://localhost:5173 | grep "Hero\|About\|Experience"  # All visible
pkill -f "vite dev"
npm run check  # 0 errors
```

---

### Phase 3: Projects Component - Portfolio Showcase
**Duration:** 1.5 hours
**Dependencies:** Phase 1 (projects.json), Phase 2 (component patterns established)
**Checkpoint:** CHECKPOINT 1 (Svelte MCP), CHECKPOINT 3 (Test carousel)

**Content:**
Replace testimonials.json with real projects from brand-profile.md:
1. **Repurpose AI** - Multi-platform content automation
2. **FeeCalc** - Creator pricing calculator
3. **Interactive Checklist Wizard** - SOP conversion tool
4. **Free AI Review Response Generator** - Review reply tool
5. **Blog Case Study** - Micro-SaaS 30-day validation

**Implementation:**
1. Use Svelte MCP: `get-documentation section:"each"` → list rendering
2. Use Context7: `get-library-docs tailwindcss` topic:"carousels" → carousel CSS
3. Create Projects.svelte:
   - Grid layout (3 columns desktop, 1 mobile)
   - Project cards with: Title, description, tech stack, link
   - Hover effects (Tailwind transforms)
4. Import `projects.json`
5. Optional: Add filtering by category (if time permits)

**Validation:**
```bash
npm run dev
# Visual: 5 projects display, grid responsive
# Test: Hover effects work, links navigate
```

**SSR Safety Checklist:**
- [ ] No client-side carousel libraries (use CSS Grid)
- [ ] Hover effects use CSS only (no JS required)
- [ ] Cards render on server

---

### Phase 4: Conversion Components - Benefits, Offer, Contact
**Duration:** 2 hours
**Dependencies:** Phase 1 (benefits.json, copy.json)
**Checkpoint:** CHECKPOINT 1 (Svelte MCP forms), CHECKPOINT 3 (Test forms)

#### Component 4: Benefits.svelte (30 minutes)
**Content:** From brand-profile.md "Core Values"
1. Simplicity over complexity
2. Proof over promise
3. Systems thinking
4. Human-centered automation
5. Integrity & alignment

**Implementation:**
1. Import `benefits.json`
2. 3-column grid (icons + text)
3. Use Tailwind typography plugin for formatting

---

#### Component 5: Offer.svelte (1 hour)
**CHECKPOINT 1:** Fetch Svelte MCP docs for form handling, Svelte 5 form state

**Content:**
- Headline: "Get 50 Agent-Ready Prompt Templates"
- Subheadline: "Solopreneur Edition - Stop prompting from scratch"
- Email signup form → delivers PDF via email

**Implementation:**
1. Use Svelte MCP: `get-documentation section:"forms"` → form validation patterns
2. Use Svelte 5 `$state` for form state:
   ```typescript
   let email = $state('');
   let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
   ```
3. Client-side validation (email format)
4. POST to `/api/signup` (frontend only for now, wire backend in Phase 6)
5. Success/error states with Tailwind transitions

**Validation:**
```bash
npm run dev
# Test: Submit form with invalid email → error
# Test: Submit valid email → loading state
# Backend wiring in Phase 6
```

**SSR Safety Checklist:**
- [ ] Form submits without JS (progressive enhancement)
- [ ] Fetch API wrapped in `browser` check
- [ ] Form renders on server

---

#### Component 6: Contact.svelte (30 minutes)
**Content:**
- Name, email, message fields
- Submit → POST to `/api/contact`

**Implementation:**
1. Reuse form pattern from Offer.svelte
2. Use Zod schema for validation (shared with backend)
3. Honeypot field for bot protection

**Validation:**
```bash
# Visual: Form renders, validation works
# Backend wiring in Phase 6
```

---

**CHECKPOINT 3 (End of Phase 4):**
```bash
npm run dev
# Test: All 6 components visible
# Test: Forms validate correctly
# Test: No console errors
```

---

### Phase 5: Infrastructure - Footer, Analytics, Polish
**Duration:** 1 hour
**Dependencies:** Phase 1 (social-links.json)
**Checkpoint:** CHECKPOINT 3 (Verify Analytics no errors)

#### Component 7: Footer.svelte (20 minutes)
**Content:**
- Social links (LinkedIn, Twitter, GitHub)
- Copyright: "© 2025 Chudi Nnorukam. All rights reserved."
- Links: Privacy Policy, Terms (placeholder for Phase 7)

**Implementation:**
1. Import `social-links.json`
2. Simple 2-row layout (links top, copyright bottom)
3. Tailwind responsive padding

---

#### Component 8: Analytics.svelte (20 minutes)
**CHECKPOINT 1:** Fetch Context7 for GTM TypeScript types

**Content:**
- Google Tag Manager integration
- Track page views, form submissions

**Implementation:**
1. Use Context7: `resolve-library-id "google tag manager"` → GTM docs
2. Create proper TypeScript types for `window.dataLayer`:
   ```typescript
   declare global {
     interface Window {
       dataLayer: Array<Record<string, unknown>>;
     }
   }
   ```
3. Use `browser` check for GTM script injection
4. NO console.log statements
5. Track events:
   - page_view (on mount)
   - email_signup (from Offer)
   - contact_form_submit (from Contact)

**Validation:**
```bash
npm run dev
# DevTools: Check window.dataLayer exists
# DevTools Console: 0 errors
grep -r "console.log" src/lib/components/Analytics.svelte  # 0 results
```

**SSR Safety Checklist:**
- [ ] GTM script injection wrapped in `browser` check
- [ ] No console.logs
- [ ] No TypeScript `any` types
- [ ] Component renders empty on server

---

#### Polish Tasks (20 minutes)
1. Run Prettier format: `npm run format`
2. Update npm vulnerabilities: `npm audit fix` or `npm update cookie esbuild`
3. Verify build: `npm run build` (must succeed)
4. Create .env.example (document all env vars)

**Validation:**
```bash
npm run format  # 0 files changed (already formatted)
npm run build   # SUCCESS
npm run check   # 0 errors
```

---

### Phase 6: Backend Integration - API Routes
**Duration:** 3 hours
**Dependencies:** Phase 4 (Offer, Contact components), Supabase/Resend/Upstash accounts
**Checkpoint:** CHECKPOINT 4 (Test with curl)

#### Setup (30 minutes)
1. Create Supabase project (if not exists)
2. Create Resend account (if not exists)
3. Create Upstash Redis (if not exists)
4. Document all env vars in .env.example
5. Create local .env file (NEVER commit)

---

#### API Route 1: /api/signup (1 hour)
**File:** `src/routes/api/signup/+server.ts`

**Implementation:**
1. Import Zod schema:
   ```typescript
   const signupSchema = z.object({
     email: z.string().email('Valid email required')
   });
   ```
2. Rate limiting (Upstash Redis):
   - 3 signups per hour per IP
   - Return 429 if exceeded
3. Store email in Supabase `leads` table
4. Send welcome email with lead magnet via Resend
5. Return success/error JSON

**Database Schema:**
```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT
);
```

**Validation:**
```bash
# Test rate limiting
curl -X POST http://localhost:5173/api/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
# Should succeed first 3 times, then 429

# Test Supabase storage
# Check Supabase dashboard for new row

# Test email delivery
# Check Resend dashboard for sent email
```

---

#### API Route 2: /api/contact (1 hour)
**File:** `src/routes/api/contact/+server.ts`

**Implementation:**
1. Import Zod schema:
   ```typescript
   const contactSchema = z.object({
     name: z.string().min(1).max(100),
     email: z.string().email(),
     message: z.string().min(10).max(1000)
   });
   ```
2. Rate limiting (5 contacts per day per IP)
3. Store in Supabase `contacts` table
4. Send notification email to `CONTACT_EMAIL` via Resend
5. Return success/error JSON

**Database Schema:**
```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT
);
```

**Validation:**
```bash
curl -X POST http://localhost:5173/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello world test message"}'
```

---

#### Integration Testing (30 minutes)
1. Wire Offer.svelte to /api/signup
2. Wire Contact.svelte to /api/contact
3. Test full flow: Form submit → API → Database → Email
4. Verify error handling (invalid email, rate limit exceeded)

**CHECKPOINT 4 (End of Phase 6):**
```bash
# Test signup flow
npm run dev
# Fill form on localhost:5173
# Verify email received
# Check Supabase for row

# Test contact flow
# Fill contact form
# Verify notification email sent
```

---

### Phase 7: Production Polish & Deploy
**Duration:** 1.5 hours
**Dependencies:** Phases 1-6 complete
**Checkpoint:** CHECKPOINT 5 (Verify Vercel preview)

#### Component Assembly (15 minutes)
**File:** `src/routes/+page.svelte`

**Implementation:**
```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Experience from '$lib/components/Experience.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Benefits from '$lib/components/Benefits.svelte';
  import Offer from '$lib/components/Offer.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Analytics from '$lib/components/Analytics.svelte';
</script>

<Analytics />
<Hero />
<About />
<Experience />
<Projects />
<Benefits />
<Offer />
<Contact />
<Footer />
```

**Validation:**
```bash
npm run dev
# Visual: All 9 components render in order
# Test: Scroll through page, verify layout
```

---

#### Final Testing (30 minutes)
1. **TypeScript:** `npm run check` (0 errors)
2. **Build:** `npm run build` (SUCCESS)
3. **Lint:** `npm run lint` (PASS)
4. **Lighthouse Audit:**
   ```bash
   npm run build
   npm run preview
   # Run Lighthouse in Chrome DevTools
   # Target: Performance ≥85, Accessibility ≥90, SEO ≥90
   ```
5. **Manual Testing:**
   - Test email signup flow
   - Test contact form
   - Test all links
   - Test responsive design (mobile, tablet, desktop)

---

#### Deployment (30 minutes)
1. Set environment variables in Vercel dashboard:
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `FROM_EMAIL`
   - `CONTACT_EMAIL`
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - `PUBLIC_GTM_ID`
   - `PUBLIC_APP_URL`
   - `LEAD_MAGNET_URL`

2. Push to main branch:
   ```bash
   git add .
   git commit -m "Complete portfolio revamp - Labs 2-7 implementation"
   git push origin main
   ```

3. Verify Vercel auto-deploy:
   - Check build logs (must succeed)
   - Visit preview URL
   - Test signup/contact forms in production

4. Verify production matches localhost:
   - Same layout
   - Same content
   - Forms work
   - No console errors

---

#### Create Missing Assets (15 minutes - OPTIONAL for MVP)
These can be added post-launch:
- Lead magnet PDF (50 Prompt Templates)
- OG images (1200x630 for Open Graph)
- Twitter card images (1200x675)
- Favicon suite (generate via realfavicongenerator.net)

---

**CHECKPOINT 5 (End of Phase 7):**
```bash
# Production verification
curl -I https://[vercel-url].vercel.app  # 200 OK
# Visual: All components visible
# Test: Submit forms, verify emails received
# Lighthouse: All scores ≥85/90
```

---

## 4. Checkpoint Integration

### CHECKPOINT 0: Task Classification (Before Each Phase)
**Purpose:** Identify task type to activate correct capabilities

**Process:**
1. Read phase description
2. Classify: Data extraction / Component / API route / Deployment
3. Activate relevant capabilities (Svelte MCP, Context7, etc.)

**Example:**
- Phase 1 → Data extraction → Manual process, no MCP needed
- Phase 2 → Components → Activate Svelte MCP
- Phase 6 → API routes → Activate Supabase/Resend docs

---

### CHECKPOINT 1: Tool Selection
**Purpose:** Fetch documentation BEFORE writing code

**Process:**
1. Identify unknowns (e.g., Svelte 5 form handling, Tailwind carousel CSS)
2. Use Svelte MCP: `list-sections` → `get-documentation`
3. Use Context7: `resolve-library-id` → `get-library-docs`
4. Review fetched docs
5. Plan component structure based on docs

**Example (Hero.svelte):**
```bash
# Svelte MCP
list-sections  # Find "event-handlers", "runes"
get-documentation section:"event-handlers"
get-documentation section:"$state"

# Context7
resolve-library-id "tailwindcss"
get-library-docs "/tailwindcss/tailwindcss" topic:"gradients"
```

---

### CHECKPOINT 2: Pre-Implementation Verification
**Purpose:** Ensure data/docs fetched correctly before coding

**Process:**
1. Verify data files imported without errors
2. Verify documentation fetched (Svelte MCP/Context7)
3. Verify SSR compatibility of planned imports
4. Create component skeleton with types

**Example:**
```typescript
// Test data import
import { projects } from '$lib/data';
console.log(projects.length); // 5

// Test TypeScript types
type Project = typeof projects[0];
// No errors = data structure valid
```

---

### CHECKPOINT 3: Incremental Testing (After Every 2 Components)
**Purpose:** Catch SSR errors immediately, not after 9 components

**Process:**
1. After implementing 2 components, run:
   ```bash
   npm run dev &
   sleep 3
   curl -I http://localhost:5173  # MUST return 200
   pkill -f "vite dev"
   ```
2. If 500 error:
   - Check for client-side imports at module level
   - Use Svelte MCP to find correct SSR-safe pattern
   - Fix component
   - Retest
3. Visual check in browser:
   - Components render
   - No console errors
   - Responsive layout works
4. Only proceed to next 2 components after pass

**Frequency:**
- Phase 2: After Hero+About, then after Experience
- Phase 3: After Projects
- Phase 4: After Benefits+Offer, then after Contact
- Phase 5: After Footer+Analytics

---

### CHECKPOINT 4: Pre-Commit Evidence
**Purpose:** Verify implementation works before committing

**Process:**
1. Run all quality gates:
   ```bash
   npm run check    # TypeScript
   npm run build    # Production build
   npm run lint     # Prettier + ESLint
   ```
2. Test API routes with curl:
   ```bash
   curl -X POST http://localhost:5173/api/signup \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   ```
3. Manual testing:
   - Test forms
   - Test responsive design
   - Check DevTools console (0 errors)
4. Only commit after all tests pass

**Evidence to Collect:**
- Screenshot of localhost showing all components
- Screenshot of successful API response
- Screenshot of Lighthouse scores

---

### CHECKPOINT 5: Pre-Push Verification
**Purpose:** Ensure production deployment will succeed

**Process:**
1. Build production preview:
   ```bash
   npm run build
   npm run preview
   ```
2. Test preview URL (usually http://localhost:4173)
3. Verify environment variables set in Vercel
4. Push to feature branch first:
   ```bash
   git checkout -b chudi/portfolio-revamp
   git push origin chudi/portfolio-revamp
   ```
5. Check Vercel preview deployment
6. Test preview URL:
   - All components visible
   - Forms work (test with real email)
   - No console errors
7. Only merge to main after preview verified

---

## 5. Capability Activation Plan

### Svelte MCP (mcp__svelte)
**When:** Before EVERY .svelte file in Phases 2-5

**Usage Pattern:**
1. Call `list-sections` to see available docs
2. Identify relevant sections (e.g., "forms", "transitions", "runes")
3. Call `get-documentation` for each section
4. Review docs before implementing

**Example Activations:**
- Hero.svelte → Fetch: `$state`, `event-handlers`, `browser environment`
- About.svelte → Fetch: `images`, `responsive design`
- Experience.svelte → Fetch: `transitions`, `$effect`, `each blocks`
- Projects.svelte → Fetch: `each blocks`, `keyed each`, `hover events`
- Offer.svelte → Fetch: `forms`, `$state`, `fetch API`, `validation`
- Contact.svelte → Fetch: `forms`, `progressive enhancement`
- Analytics.svelte → Fetch: `onMount`, `browser check`, `TypeScript types`

**Critical for SSR Safety:** Always check "browser environment" docs before using client-only APIs.

---

### Context7 (mcp__context7)
**When:** For Tailwind patterns, external library documentation

**Usage Pattern:**
1. Call `resolve-library-id` with library name
2. Call `get-library-docs` with Context7 ID + topic
3. Review patterns, copy CSS classes

**Example Activations:**
- Hero.svelte → Topic: "gradients", "responsive typography"
- About.svelte → Topic: "two column layout", "responsive images"
- Experience.svelte → Topic: "timelines", "vertical layouts"
- Projects.svelte → Topic: "grid layouts", "card components", "hover effects"
- Offer.svelte → Topic: "form styling", "button states"
- Analytics.svelte → Topic: "Google Tag Manager types" (if Context7 has GTM docs)

---

### web-design-principles Skill
**When:** For layout decisions, UX patterns

**Usage Pattern:**
1. Activate skill before starting Phase 2
2. Reference for:
   - Component spacing/padding
   - Color contrast (accessibility)
   - Form UX best practices
   - Mobile-first responsive design
3. Use to validate layout decisions

**Example Questions:**
- "What's the recommended spacing between Hero and About sections?"
- "How should I handle form error states for accessibility?"
- "What's the ideal width for a timeline component?"

---

### code-architecture-reviewer Agent
**When:** After Phases 2, 3, 4, 6 (major implementation blocks)

**Usage Pattern:**
1. After implementing 3-4 components, launch reviewer
2. Provide files for review:
   - All components in phase
   - Related data files
   - API routes (Phase 6)
3. Review feedback, apply fixes
4. Re-run quality gates

**Example Invocations:**
- After Phase 2 → Review: Hero, About, Experience
- After Phase 3 → Review: Projects
- After Phase 4 → Review: Benefits, Offer, Contact
- After Phase 6 → Review: /api/signup, /api/contact

---

### frontend-error-fixer Skill
**When:** If component crashes or SSR error occurs

**Usage Pattern:**
1. Activate when CHECKPOINT 3 returns HTTP 500
2. Provide:
   - Component code
   - Error message from console/logs
   - Browser DevTools console output
3. Apply suggested fixes
4. Retest with CHECKPOINT 3

**Example Error Scenarios:**
- "Component causes HTTP 500 on server render"
- "Cannot read property of undefined on SSR"
- "Module not found error on client hydration"

---

### build-error-resolver Skill
**When:** If `npm run check` or `npm run build` fails

**Usage Pattern:**
1. Activate when TypeScript errors occur
2. Provide:
   - Full error output from `npm run check`
   - Affected files
   - tsconfig.json (if needed)
3. Apply type fixes
4. Re-run check

**Example Error Scenarios:**
- "Type 'X' is not assignable to type 'Y'"
- "Cannot find module '$lib/data'"
- "Property 'dataLayer' does not exist on type 'Window'"

---

## 6. SSR Safety Protocol

### Forbidden Module-Level Imports
**NEVER import these at module level (top of <script>):**

```typescript
// ❌ FORBIDDEN - causes SSR crash
import { goto, pushState, replaceState, invalidate, invalidateAll } from '$app/navigation';
import { page, navigating, updated } from '$app/stores';

// ❌ FORBIDDEN - client-only APIs
import { onMount } from 'svelte';  // OK to import, but use ONLY for client code
```

---

### Correct SSR-Safe Patterns

**Pattern 1: Browser Check for Client-Only Code**
```typescript
import { browser } from '$app/environment';

// ✅ CORRECT
function handleClick() {
  if (browser) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
```

**Pattern 2: Use onMount for Client-Side Initialization**
```typescript
import { onMount } from 'svelte';

// ✅ CORRECT
onMount(() => {
  // This code ONLY runs on client
  const observer = new IntersectionObserver(/* ... */);
  return () => observer.disconnect();
});
```

**Pattern 3: Conditional Imports Inside Functions**
```typescript
// ✅ CORRECT
async function handleSubmit() {
  if (browser) {
    const { goto } = await import('$app/navigation');
    goto('/success');
  }
}
```

**Pattern 4: Use Svelte 5 $effect Instead of onMount**
```typescript
import { browser } from '$app/environment';

// ✅ CORRECT (Svelte 5 preferred)
$effect(() => {
  if (browser) {
    // Client-only side effect
    console.log('Page loaded');
  }
});
```

---

### SSR Testing Checklist (Run After Each Component)

```bash
# 1. Start dev server
npm run dev &

# 2. Wait for server to start
sleep 3

# 3. Test SSR (must return 200, not 500)
curl -I http://localhost:5173

# 4. Check server-rendered HTML (should contain component content)
curl http://localhost:5173 | grep "Hero\|About\|Experience"

# 5. Kill server
pkill -f "vite dev"

# 6. If HTTP 500, check for client-side imports
grep -r "from '\$app/navigation'" src/lib/components/
grep -r "from '\$app/stores'" src/lib/components/
# These should return 0 results OR be inside functions with browser checks
```

---

### Component-Level SSR Safety Rules

**Hero.svelte:**
- ❌ Do NOT use `goto` for scroll (use `scrollIntoView` with browser check)
- ✅ OK to use click handlers (Svelte compiles them safely)

**About.svelte:**
- ❌ Do NOT use client-side image libraries (use native `<img>`)
- ✅ OK to lazy load with `loading="lazy"` (SSR-safe)

**Experience.svelte:**
- ❌ Do NOT use Intersection Observer at module level
- ✅ OK to use in `onMount` or `$effect` with browser check

**Projects.svelte:**
- ❌ Do NOT import carousel libraries (use CSS Grid)
- ✅ OK to use CSS hover effects (SSR-safe)

**Offer.svelte:**
- ❌ Do NOT use `fetch` at module level
- ✅ OK to use in form submit handler (always client-side)

**Contact.svelte:**
- ✅ Same as Offer.svelte

**Analytics.svelte:**
- ❌ Do NOT inject GTM script at module level
- ✅ OK to inject in `onMount` or `$effect` with browser check
- ❌ Do NOT access `window.dataLayer` without browser check

---

### Emergency Rollback Procedure (If SSR Breaks)

**Symptoms:**
- HTTP 500 on localhost
- "Cannot access X before initialization" error
- "Module not found" on server render

**Steps:**
1. **Identify breaking component:**
   ```bash
   git diff HEAD~1 src/lib/components/
   # Component added/modified in last commit = likely culprit
   ```

2. **Check for forbidden imports:**
   ```bash
   grep -n "from '\$app/navigation'" src/lib/components/[Component].svelte
   grep -n "from '\$app/stores'" src/lib/components/[Component].svelte
   ```

3. **Fetch Svelte MCP for correct pattern:**
   ```bash
   # Use Svelte MCP
   get-documentation section:"browser environment"
   get-documentation section:"$effect"
   ```

4. **Reimplement component with SSR-safe pattern**

5. **Test in isolation:**
   ```bash
   # Temporarily comment out component in +page.svelte
   # Add back one at a time to isolate issue
   ```

6. **Re-integrate after fix verified**

---

## 7. Deliverables Checklist

### Dev Docs Directory
**Location:** `/Users/chudinnorukam/Projects/prompt-pack-landing/dev/active/portfolio-revamp/`

**Files:**
- [x] `portfolio-revamp-plan.md` (this document)
- [ ] `portfolio-revamp-context.md` (key files, decisions, current state)
- [ ] `portfolio-revamp-tasks.md` (granular task checklist)

---

### Data Files (Phase 1)
**Location:** `src/lib/data/`

- [ ] `site-config.json` - Name, title, description, URLs
- [ ] `social-links.json` - Social media links
- [ ] `projects.json` - 5 portfolio projects
- [ ] `experience.json` - Work/education timeline
- [ ] `skills.json` - 7 skill categories
- [ ] `benefits.json` - Value propositions
- [ ] `copy.json` - Hero, CTAs, section headers
- [ ] `index.ts` - Data loader with TypeScript types

---

### Components (Phases 2-5)
**Location:** `src/lib/components/`

- [ ] `Hero.svelte` - Headline + CTA (Phase 2)
- [ ] `About.svelte` - Profile + bio + stats (Phase 2)
- [ ] `Experience.svelte` - Timeline (Phase 2)
- [ ] `Projects.svelte` - Portfolio grid (Phase 3)
- [ ] `Benefits.svelte` - Value props (Phase 4)
- [ ] `Offer.svelte` - Email signup (Phase 4)
- [ ] `Contact.svelte` - Contact form (Phase 4)
- [ ] `Footer.svelte` - Links + copyright (Phase 5)
- [ ] `Analytics.svelte` - GTM integration (Phase 5)

---

### API Routes (Phase 6)
**Location:** `src/routes/api/`

- [ ] `signup/+server.ts` - Email signup handler
- [ ] `contact/+server.ts` - Contact form handler

---

### Configuration (Phase 5, 6, 7)
- [ ] `.env.example` - Environment variables template
- [ ] Update `README.md` with project description
- [ ] Update `ARCHITECTURE.md` with implementation notes

---

### Testing (Phase 7)
- [ ] Component tests (optional for MVP)
- [ ] API route tests (optional for MVP)
- [ ] E2E tests updated (optional for MVP)
- [ ] Lighthouse audit results documented

---

### Assets (Phase 7 - Optional)
- [ ] Lead magnet PDF (50 Prompt Templates)
- [ ] OG image (1200x630)
- [ ] Twitter card image (1200x675)
- [ ] Favicon suite

---

## 8. Success Criteria

### Build Validation
```bash
# All must PASS:
npm run check    # TypeScript: 0 errors
npm run build    # Vite build: SUCCESS
npm run lint     # Prettier + ESLint: PASS
```

---

### Localhost Validation
```bash
npm run dev

# 1. HTTP Status
curl -I http://localhost:5173
# Expected: HTTP/1.1 200 OK

# 2. SSR Content
curl http://localhost:5173 | grep -o "Hero\|About\|Experience\|Projects"
# Expected: All 4 present

# 3. Components Render
# Visual: Open http://localhost:5173 in browser
# Expected: See all 9 components in order

# 4. Forms Work
# Test: Submit email signup form
# Expected: Success message, no console errors

# 5. DevTools Console
# Expected: 0 errors, 0 warnings
```

---

### Production Validation
```bash
# After Vercel deploy:

# 1. HTTP Status
curl -I https://[vercel-url].vercel.app
# Expected: HTTP/2 200

# 2. Content Match
# Visual: Compare localhost vs production
# Expected: Identical layout, content, styling

# 3. Forms Work
# Test: Submit forms with real email
# Expected: Email delivered via Resend

# 4. Database Check
# Supabase dashboard: Check for new rows in leads/contacts tables
```

---

### Lighthouse Audit
```bash
npm run build
npm run preview
# Open Chrome DevTools → Lighthouse → Run audit

# Target Scores:
# Performance: ≥85
# Accessibility: ≥90
# Best Practices: ≥90
# SEO: ≥90
```

**Key Metrics:**
- FCP (First Contentful Paint): <1.8s
- LCP (Largest Contentful Paint): <2.5s
- CLS (Cumulative Layout Shift): <0.1
- TTI (Time to Interactive): <3.8s

---

### Content Verification
**Source:** `brand-profile.md`

**Checklist:**
- [ ] Hero headline matches brand summary
- [ ] About bio matches brand summary
- [ ] Experience entries match brand-profile.md dates/descriptions
- [ ] All 5 projects present with correct names
- [ ] Skills match "Skills & Expertise" section
- [ ] Benefits match "Core Values"
- [ ] Voice/tone consistent (grounded, ironic, human-aware)

**Test:** Side-by-side comparison of site vs brand-profile.md (zero discrepancies)

---

### SSR Compliance
```bash
# 1. No Client-Side Imports at Module Level
grep -r "from '\$app/navigation'" src/lib/components/
grep -r "from '\$app/stores'" src/lib/components/
# Expected: 0 results OR wrapped in functions with browser checks

# 2. Server-Rendered HTML
curl http://localhost:5173 > output.html
grep "Hero\|About\|Experience" output.html
# Expected: All component content present (not just loading spinners)

# 3. No SSR Errors in Logs
npm run dev 2>&1 | grep "500\|Error\|Cannot"
# Expected: 0 critical errors
```

---

## 9. Time Estimates Per Phase

| Phase | Duration | Tasks | Dependencies |
|-------|----------|-------|--------------|
| **Phase 1: Foundation** | 2h | Data extraction, JSON files, TypeScript types | None |
| **Phase 2: Core Components** | 3h | Hero (1h), About (1h), Experience (1h) | Phase 1 |
| **Phase 3: Projects** | 1.5h | Projects.svelte, grid layout, content | Phase 1, 2 |
| **Phase 4: Conversion** | 2h | Benefits (30m), Offer (1h), Contact (30m) | Phase 1 |
| **Phase 5: Infrastructure** | 1h | Footer (20m), Analytics (20m), Polish (20m) | Phase 1 |
| **Phase 6: Backend** | 3h | Setup (30m), Signup API (1h), Contact API (1h), Integration (30m) | Phase 4 |
| **Phase 7: Production** | 1.5h | Assembly (15m), Testing (30m), Deploy (30m), Assets (15m) | All phases |
| **TOTAL** | **14h** | 7 phases, 9 components, 2 API routes, 7 data files | - |

---

### Daily Breakdown (4-5h/day)

**Day 1 (5h):**
- Phase 1: Foundation (2h)
- Phase 2: Core Components (3h)
- End: Hero, About, Experience visible on localhost

**Day 2 (5h):**
- Phase 3: Projects (1.5h)
- Phase 4: Conversion (2h)
- Phase 5: Infrastructure (1h)
- Phase 6: Backend Setup + Signup API (1.5h from next day)
- End: All 9 components visible, signup form works

**Day 3 (4h):**
- Phase 6: Contact API + Integration (1.5h)
- Phase 7: Production (1.5h)
- Buffer: 1h for fixes
- End: Production deployed, all success criteria met

---

## 10. Rollback Plan

### If SSR Breaks Again

**Detection:**
```bash
curl -I http://localhost:5173
# Returns: HTTP/1.1 500 Internal Server Error
```

**Step 1: Identify Breaking Component**
```bash
# Check git diff
git diff HEAD~1 src/lib/components/

# Identify last component added/modified
# This is likely the culprit
```

---

**Step 2: Check for Client-Side Imports**
```bash
# Search for forbidden imports
grep -rn "from '\$app/navigation'" src/lib/components/
grep -rn "from '\$app/stores'" src/lib/components/

# Example output:
# Hero.svelte:3:import { goto } from '$app/navigation';
#                    ^^^^^^ FOUND THE ISSUE
```

---

**Step 3: Use Svelte MCP for Correct Pattern**
```bash
# Fetch SSR-safe docs
svelte-mcp list-sections
# Look for "browser environment", "$effect", "onMount"

svelte-mcp get-documentation section:"browser environment"
# Read docs, find correct pattern
```

**Example Fix:**
```typescript
// ❌ BEFORE (broken)
import { goto } from '$app/navigation';

function handleClick() {
  goto('/success');
}

// ✅ AFTER (fixed)
import { browser } from '$app/environment';

async function handleClick() {
  if (browser) {
    const { goto } = await import('$app/navigation');
    goto('/success');
  }
}
```

---

**Step 4: Test in Isolation**
```bash
# Temporarily comment out broken component in +page.svelte
# Verify other components still work
npm run dev
curl -I http://localhost:5173  # Should return 200

# Uncomment component with fix
# Test again
curl -I http://localhost:5173  # Should return 200
```

---

**Step 5: Re-Integrate After Verification**
```bash
# If isolated test passes:
npm run check   # TypeScript
npm run build   # Production build
npm run dev     # Visual check

# Only commit after all tests pass
git add .
git commit -m "Fix SSR error in [Component].svelte"
```

---

### If Build Fails After npm Update

**Scenario:** Updated `cookie` or `esbuild` packages, now build fails

**Step 1: Revert package-lock.json**
```bash
git checkout HEAD -- package-lock.json
npm install
npm run build  # Should succeed now
```

**Step 2: Update One Package at a Time**
```bash
# Update cookie only
npm update cookie
npm run build
# If fails: git checkout HEAD -- package-lock.json && npm install

# Update esbuild only
npm update esbuild
npm run build
# If fails: git checkout HEAD -- package-lock.json && npm install
```

**Step 3: Research Breaking Changes**
```bash
# If both fail, check changelogs
npm view cookie versions
npm view esbuild versions
# Find last known working version
# Pin in package.json:
# "cookie": "0.6.0"
```

---

### If TypeScript Errors After Component Implementation

**Scenario:** `npm run check` fails with type errors

**Step 1: Read Error Message**
```bash
npm run check 2>&1 | head -20
# Example:
# Error: Type 'string | undefined' is not assignable to type 'string'
# File: src/lib/components/About.svelte:15
```

**Step 2: Fix Common Type Issues**

**Issue 1: Undefined Property**
```typescript
// ❌ BEFORE
let user = data.user;  // Type: User | undefined
const name = user.name;  // Error: Object is possibly 'undefined'

// ✅ AFTER
const name = data.user?.name ?? 'Guest';
```

**Issue 2: Implicit Any**
```typescript
// ❌ BEFORE
let items = [];  // Type: any[]
items.push({ id: 1 });  // No error, but dangerous

// ✅ AFTER
type Item = { id: number; name: string };
let items: Item[] = [];
```

**Issue 3: Missing Window Types**
```typescript
// ❌ BEFORE
window.dataLayer.push({ event: 'test' });  // Error: Property 'dataLayer' does not exist

// ✅ AFTER
declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
  }
}
```

**Step 3: Use build-error-resolver Skill**
- Provide full error output
- Provide affected component code
- Apply suggested fixes
- Re-run `npm run check`

---

### If Forms Don't Work After Backend Integration

**Scenario:** Forms submit but no email received, no database row

**Step 1: Check API Route Logs**
```bash
npm run dev
# Submit form
# Check terminal for logs:
# POST /api/signup 200  ← Success
# POST /api/signup 500  ← Error
```

**Step 2: Test API Route Directly**
```bash
curl -X POST http://localhost:5173/api/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}' \
  -v

# Check response:
# 200 + success message = API works
# 400 + validation error = Check Zod schema
# 500 + internal error = Check Supabase/Resend connection
```

**Step 3: Verify Environment Variables**
```bash
# Check .env file exists
ls -la .env

# Check variables set
grep "SUPABASE_URL" .env
grep "RESEND_API_KEY" .env

# If missing: Copy from .env.example
cp .env.example .env
# Fill in actual values
```

**Step 4: Check Supabase Connection**
```typescript
// Add debug logging to API route
import { supabase } from '$lib/server/supabase';

const { data, error } = await supabase.from('leads').select('*').limit(1);
console.log('Supabase test:', { data, error });
// Should log: { data: [...], error: null }
```

**Step 5: Check Resend Connection**
```typescript
// Test Resend API
const response = await fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    from: 'test@example.com',
    to: 'your@email.com',
    subject: 'Test',
    html: '<p>Test</p>'
  })
});
console.log('Resend test:', await response.json());
// Should log: { id: '...' } (success)
```

---

## 11. Implementation Notes

### Critical Success Factors
1. **Always use Svelte MCP before creating components** - Prevents SSR errors
2. **Test localhost after every 2 components** - Catches issues early
3. **Never commit without running quality gates** - Prevents broken builds
4. **Extract content verbatim from brand-profile.md** - Maintains voice consistency
5. **Use browser checks for all client-side APIs** - SSR compliance

### Common Pitfalls to Avoid
1. **Gun-blazing implementation** - Implement all 9 components without testing → All break
2. **Skipping Svelte MCP** - Guess SSR patterns → HTTP 500 errors
3. **Testing only at end** - Discover SSR error in component 9 → Can't isolate which one broke
4. **Inventing content** - Write generic copy → Doesn't match brand voice
5. **Forgetting browser checks** - Use `window` at module level → SSR crash

### Key Differentiators from Previous Failure
| Previous Attempt | This Plan |
|------------------|-----------|
| No plan mode | Comprehensive 11-section plan |
| No TodoWrite tracking | Granular task checklist (portfolio-revamp-tasks.md) |
| No incremental testing | CHECKPOINT 3 after every 2 components |
| No Svelte MCP usage | Mandatory MCP fetch before each component |
| Committed without verification | CHECKPOINT 4 before every commit |
| No SSR safety checks | Explicit SSR protocol (Section 6) |

### Estimated Effort by Complexity
**High Effort (3-4h each):**
- Phase 6: Backend Integration (Supabase, Resend, rate limiting)

**Medium Effort (1-2h each):**
- Phase 1: Data extraction (manual, tedious)
- Phase 2: Core components (Hero, About, Experience)
- Phase 4: Conversion components (Offer form validation)

**Low Effort (<1h each):**
- Phase 3: Projects (simple grid)
- Phase 5: Footer, Analytics (minimal logic)
- Phase 7: Deployment (automated via Vercel)

---

## Appendices

### A. Data Schema Definitions

**site-config.json**
```typescript
{
  "name": "Chudi Nnorukam",
  "title": "AI Systems Architect",
  "description": "I design agent-based architectures that turn complex workflows into simple, self-improving systems",
  "url": "https://[domain].com",
  "email": "contact@[domain].com",
  "leadMagnetTitle": "50 Agent-Ready Prompt & Workflow Templates",
  "leadMagnetSubtitle": "Solopreneur Edition"
}
```

**social-links.json**
```typescript
[
  { "platform": "LinkedIn", "url": "https://linkedin.com/in/..." },
  { "platform": "Twitter", "url": "https://twitter.com/..." },
  { "platform": "GitHub", "url": "https://github.com/..." }
]
```

**projects.json**
```typescript
[
  {
    "id": "repurpose-ai",
    "title": "Repurpose AI",
    "description": "Turns one long-form idea into multi-platform content + scheduled posts automatically",
    "tech": ["n8n", "Claude", "API integrations"],
    "link": null
  },
  // ... 4 more
]
```

**experience.json**
```typescript
[
  {
    "id": "freelance-dev",
    "title": "AI Systems & Micro-SaaS Architect",
    "company": "Freelance Developer",
    "startDate": "2025-07",
    "endDate": null,
    "current": true,
    "highlights": [
      "Architected autonomous AI agents using Cursor, n8n, Claude + custom pipelines",
      "Built interactive web apps with Next.js & Tailwind"
    ]
  },
  // ... 1 more
]
```

**skills.json**
```typescript
[
  "Prompt & Agent Architecture",
  "Micro-SaaS Development",
  "Full-Stack Engineering (Next.js, React, Node.js)",
  "SEO & Content Strategy",
  "Recursive AI Training",
  "Trauma-Informed Tech",
  "Systems Thinking"
]
```

**benefits.json**
```typescript
[
  {
    "title": "Simplicity over complexity",
    "description": "A good workflow solves one thing well"
  },
  // ... 4 more from Core Values
]
```

**copy.json**
```typescript
{
  "hero": {
    "headline": "I design agent-based architectures that turn complex workflows into simple, self-improving systems",
    "subheadline": "AI Systems Architect helping solopreneurs reclaim time through autonomous workflows",
    "cta": "Get 50 Free Prompt Templates"
  },
  "about": {
    "heading": "About",
    "bio": "..." // From brand-profile.md Brand Summary
  },
  "experience": {
    "heading": "Experience"
  },
  "projects": {
    "heading": "Featured Projects"
  },
  "benefits": {
    "heading": "My Approach"
  },
  "offer": {
    "heading": "Get 50 Agent-Ready Prompt Templates",
    "subheading": "Solopreneur Edition - Stop prompting from scratch",
    "cta": "Download Free Templates"
  },
  "contact": {
    "heading": "Get in Touch"
  }
}
```

---

### B. Environment Variables Template

**.env.example**
```bash
# Supabase
PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Resend
RESEND_API_KEY=re_...
FROM_EMAIL=noreply@[domain].com
CONTACT_EMAIL=contact@[domain].com

# Upstash Redis
UPSTASH_REDIS_REST_URL=https://[region].upstash.io
UPSTASH_REDIS_REST_TOKEN=AX...

# Analytics
PUBLIC_GTM_ID=GTM-XXXXXXX

# App
PUBLIC_APP_URL=https://[domain].com
LEAD_MAGNET_URL=https://[domain].com/downloads/50-prompt-templates.pdf
```

---

### C. Component Import Order

**src/routes/+page.svelte** (Final Assembly)
```svelte
<script lang="ts">
  // Analytics first (for tracking)
  import Analytics from '$lib/components/Analytics.svelte';

  // Then components in visual order
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Experience from '$lib/components/Experience.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Benefits from '$lib/components/Benefits.svelte';
  import Offer from '$lib/components/Offer.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>50 Agent-Ready Prompt & Workflow Templates – Chudi Nnorukam</title>
  <meta name="description" content="Stop prompting from scratch. Get 50 ready-to-run templates built for solopreneurs by an AI Systems Architect." />
</svelte:head>

<Analytics />

<main class="min-h-screen">
  <Hero />
  <About />
  <Experience />
  <Projects />
  <Benefits />
  <Offer />
  <Contact />
</main>

<Footer />
```

---

### D. Quality Gate Commands Reference

```bash
# Before every commit (CHECKPOINT 4)
npm run check    # TypeScript + Svelte check
npm run build    # Production build
npm run lint     # Prettier + ESLint

# During development
npm run dev      # Dev server
npm run preview  # Production preview

# Testing (Phase 7)
npm test         # Unit tests
npm run test:e2e # E2E tests

# Formatting
npm run format   # Auto-format all files

# SSR validation (CHECKPOINT 3)
npm run dev &
sleep 3
curl -I http://localhost:5173
pkill -f "vite dev"
```

---

## End of Plan

**Next Steps:**
1. Create `portfolio-revamp-context.md` (key files, decisions, current state)
2. Create `portfolio-revamp-tasks.md` (granular task checklist for TodoWrite)
3. Begin Phase 1: Data extraction from brand-profile.md

**Success Metric Reminder:**
- Production Readiness Score: 35/100 → 90+/100
- Timeline: 14 hours over 3 days
- Zero SSR errors (learned from previous failure)
- All content matches brand-profile.md verbatim
