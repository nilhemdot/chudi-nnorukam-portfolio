# Portfolio Revamp - Task Checklist

**Project:** prompt-pack-landing
**Timeline:** 14 hours over 3 days
**Started:** Not yet
**Current Phase:** Planning Complete

---

## Phase 1: Foundation - Data Layer (2 hours)

### Setup (15 min)
- [ ] Create `src/lib/data/` directory
- [ ] Open brand-profile.md for reference
- [ ] Create data schema planning doc (scratch notes)

### Data File Creation (1h 15min)
- [ ] Create `src/lib/data/site-config.json`
  - Extract: Name, title, description from brand-profile.md lines 3-6
  - Add: URL placeholders (update in Phase 7)
- [ ] Create `src/lib/data/social-links.json`
  - Extract: LinkedIn, Twitter, GitHub URLs (get from Chudi)
  - Structure: Array of `{ platform, url }` objects
- [ ] Create `src/lib/data/projects.json`
  - Extract: 5 projects from brand-profile.md lines 26-31
  - Structure: Array with id, title, description, tech, link
- [ ] Create `src/lib/data/experience.json`
  - Extract: 2 work entries from brand-profile.md lines 42-48
  - Structure: Array with id, title, company, dates, highlights
- [ ] Create `src/lib/data/skills.json`
  - Extract: 7 skills from brand-profile.md lines 33-40
  - Structure: Array of strings
- [ ] Create `src/lib/data/benefits.json`
  - Extract: 5 core values from brand-profile.md lines 19-24
  - Structure: Array with title, description
- [ ] Create `src/lib/data/copy.json`
  - Extract: Headlines, CTAs from brand-profile.md
  - Structure: Nested object (hero, about, experience, etc.)

### TypeScript Types (20 min)
- [ ] Create `src/lib/data/index.ts`
- [ ] Define `SiteConfig` type
- [ ] Define `SocialLink` type
- [ ] Define `Project` type
- [ ] Define `Experience` type
- [ ] Define `Benefit` type
- [ ] Define `Copy` type (nested)
- [ ] Export all types and data

### Validation (10 min)
- [ ] Test import in `src/routes/+page.svelte`
- [ ] Verify no TypeScript errors: `npm run check`
- [ ] Verify data structure matches brand-profile.md
- [ ] Run `npm run format` (format new JSON files)

---

## Phase 2: Core Components - Hero, About, Experience (3 hours)

### Hero.svelte (1 hour)

#### CHECKPOINT 1: Documentation Fetch (10 min)
- [ ] Use Svelte MCP: `list-sections`
- [ ] Use Svelte MCP: `get-documentation section:"$state"`
- [ ] Use Svelte MCP: `get-documentation section:"event-handlers"`
- [ ] Review docs for SSR-safe event handling

#### Implementation (40 min)
- [ ] Create `src/lib/components/Hero.svelte`
- [ ] Import `copy.json` (hero.headline, hero.subheadline, hero.cta)
- [ ] Add gradient background (Tailwind: from-slate-50 to-slate-100)
- [ ] Add headline (responsive typography: text-4xl → md:text-5xl)
- [ ] Add subheadline (text-xl text-slate-600)
- [ ] Add CTA button (bg-slate-900 text-white)
- [ ] Implement scroll to Offer section:
  ```typescript
  import { browser } from '$app/environment';

  function scrollToOffer() {
    if (browser) {
      document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
    }
  }
  ```
- [ ] Add responsive padding (px-4 md:px-8 lg:px-16)
- [ ] Center content vertically (min-h-screen flex items-center)

#### Validation (10 min)
- [ ] Test import in +page.svelte: `<Hero />`
- [ ] Run dev server: `npm run dev`
- [ ] Visual check: Hero renders, gradient visible
- [ ] Test CTA button: Clicks scroll to #offer (add temp div for testing)
- [ ] Test responsive: Resize browser, verify typography scales
- [ ] DevTools console: 0 errors
- [ ] Run TypeScript check: `npm run check`

#### SSR Safety Check (5 min)
- [ ] Verify no `goto` imports at module level
- [ ] Verify scroll handler wrapped in browser check
- [ ] Test SSR: `curl -I http://localhost:5173` → 200 OK
- [ ] View source: Hero content visible in HTML

---

### About.svelte (1 hour)

#### CHECKPOINT 1: Documentation Fetch (10 min)
- [ ] Use Svelte MCP: `get-documentation section:"images"`
- [ ] Use Context7: `resolve-library-id "tailwindcss"`
- [ ] Use Context7: `get-library-docs "/tailwindcss/tailwindcss" topic:"two column layout"`
- [ ] Review docs for responsive image patterns

#### Implementation (40 min)
- [ ] Create `src/lib/components/About.svelte`
- [ ] Import `copy.json` (about.bio) and `site-config.json` (name, title)
- [ ] Create two-column layout (grid grid-cols-1 md:grid-cols-2)
- [ ] Left column: Profile photo
  - Path: `/static/images/chudi-profile-800.jpg`
  - Add `loading="lazy"` attribute
  - Add alt text: "Chudi Nnorukam, AI Systems Architect"
  - Responsive sizing (w-full max-w-sm mx-auto)
- [ ] Right column: Bio + Stats
  - Bio text from copy.json
  - Stats sidebar:
    - "60+ Custom Prompt Systems Designed"
    - "5 Micro-SaaS Products Launched"
    - "3 Years AI Systems Experience"
- [ ] Add section heading "About"
- [ ] Add responsive spacing (py-16 md:py-24)

#### Validation (10 min)
- [ ] Test import in +page.svelte: `<About />`
- [ ] Visual check: Profile photo loads (verify path correct)
- [ ] Visual check: Bio text readable, stats display
- [ ] Test responsive: Stack columns on mobile
- [ ] DevTools Network: Verify image lazy-loaded
- [ ] DevTools console: 0 errors
- [ ] Run TypeScript check: `npm run check`

#### SSR Safety Check (5 min)
- [ ] Verify no client-side image libraries used
- [ ] Verify component uses native `<img>` tag
- [ ] Test SSR: `curl http://localhost:5173 | grep "About"`
- [ ] View source: About content visible in HTML

---

### Experience.svelte (1 hour)

#### CHECKPOINT 1: Documentation Fetch (10 min)
- [ ] Use Svelte MCP: `get-documentation section:"transitions"`
- [ ] Use Svelte MCP: `get-documentation section:"each"`
- [ ] Use Svelte MCP: `get-documentation section:"$effect"`
- [ ] Use Context7: `get-library-docs "/tailwindcss/tailwindcss" topic:"timelines"`

#### Implementation (40 min)
- [ ] Create `src/lib/components/Experience.svelte`
- [ ] Import `experience.json`
- [ ] Add section heading "Experience"
- [ ] Create vertical timeline layout:
  - Each entry: Company, role, dates, highlights
  - Connector line between entries (border-l-2 border-slate-300)
  - Timeline dot (rounded-full bg-slate-900)
- [ ] Add fade-in animation on scroll (optional for MVP):
  ```typescript
  import { browser } from '$app/environment';

  $effect(() => {
    if (browser) {
      const observer = new IntersectionObserver(/* ... */);
      // Animate timeline entries
      return () => observer.disconnect();
    }
  });
  ```
- [ ] Add responsive spacing (py-16 md:py-24)

#### Validation (10 min)
- [ ] Test import in +page.svelte: `<Experience />`
- [ ] Visual check: Timeline renders, 2 entries visible
- [ ] Visual check: Connector lines display
- [ ] Test responsive: Timeline readable on mobile
- [ ] Test animations: Scroll triggers fade-in (if implemented)
- [ ] DevTools console: 0 errors
- [ ] Run TypeScript check: `npm run check`

#### SSR Safety Check (5 min)
- [ ] Verify Intersection Observer wrapped in browser check or $effect
- [ ] Verify timeline renders static HTML on server
- [ ] Test SSR: `curl http://localhost:5173 | grep "Experience"`
- [ ] View source: Timeline entries visible in HTML

---

### CHECKPOINT 3: End of Phase 2 (10 min)
- [ ] All 3 components imported in +page.svelte
- [ ] Run dev server: `npm run dev`
- [ ] Test SSR: `curl -I http://localhost:5173` → 200 OK
- [ ] Visual check: Hero, About, Experience all visible
- [ ] DevTools console: 0 errors
- [ ] Run quality gates:
  - [ ] `npm run check` → 0 errors
  - [ ] `npm run build` → SUCCESS
  - [ ] `npm run lint` → PASS
- [ ] Kill dev server: `pkill -f "vite dev"`

---

## Phase 3: Projects Component (1.5 hours)

### CHECKPOINT 1: Documentation Fetch (10 min)
- [ ] Use Svelte MCP: `get-documentation section:"each"`
- [ ] Use Context7: `get-library-docs "/tailwindcss/tailwindcss" topic:"grid"`
- [ ] Use Context7: `get-library-docs "/tailwindcss/tailwindcss" topic:"cards"`

### Implementation (1h 10min)
- [ ] Create `src/lib/components/Projects.svelte`
- [ ] Import `projects.json`
- [ ] Add section heading "Featured Projects"
- [ ] Create grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- [ ] Create project cards:
  - Title (text-xl font-bold)
  - Description (text-slate-600)
  - Tech stack badges (flex flex-wrap gap-2)
  - Link (if project.link exists)
- [ ] Add hover effects:
  - Card lift: `hover:scale-105 transition-transform`
  - Shadow: `hover:shadow-xl`
- [ ] Add responsive spacing (py-16 md:py-24)
- [ ] Add gap between cards (gap-6 md:gap-8)

### Validation (10 min)
- [ ] Test import in +page.svelte: `<Projects />`
- [ ] Visual check: 5 projects display in grid
- [ ] Visual check: Hover effects work (scale + shadow)
- [ ] Test responsive: 1 column mobile, 2 tablet, 3 desktop
- [ ] Test links: Click project links (if any)
- [ ] DevTools console: 0 errors
- [ ] Run TypeScript check: `npm run check`

### SSR Safety Check (5 min)
- [ ] Verify no client-side carousel libraries used
- [ ] Verify hover effects use CSS only (no JS)
- [ ] Test SSR: `curl http://localhost:5173 | grep "Projects"`
- [ ] View source: Project cards visible in HTML

### CHECKPOINT 3: End of Phase 3 (5 min)
- [ ] Run dev server: `npm run dev`
- [ ] Test SSR: `curl -I http://localhost:5173` → 200 OK
- [ ] Visual check: All 4 components visible
- [ ] Kill dev server

---

## Phase 4: Conversion Components (2 hours)

### Benefits.svelte (30 min)

#### CHECKPOINT 1: Documentation Fetch (5 min)
- [ ] Use Context7: `get-library-docs "/tailwindcss/tailwindcss" topic:"grid"`

#### Implementation (20 min)
- [ ] Create `src/lib/components/Benefits.svelte`
- [ ] Import `benefits.json`
- [ ] Add section heading "My Approach"
- [ ] Create 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- [ ] Each benefit card:
  - Title (text-lg font-semibold)
  - Description (text-slate-600)
- [ ] Add responsive spacing (py-16 md:py-24)

#### Validation (5 min)
- [ ] Test import in +page.svelte: `<Benefits />`
- [ ] Visual check: 5 benefits display
- [ ] Test responsive: Stack on mobile, grid on desktop
- [ ] Run TypeScript check: `npm run check`

---

### Offer.svelte (1 hour)

#### CHECKPOINT 1: Documentation Fetch (10 min)
- [ ] Use Svelte MCP: `get-documentation section:"forms"`
- [ ] Use Svelte MCP: `get-documentation section:"$state"`
- [ ] Review form validation patterns

#### Implementation (40 min)
- [ ] Create `src/lib/components/Offer.svelte`
- [ ] Import `copy.json` (offer.heading, offer.subheading, offer.cta)
- [ ] Add section id: `id="offer"` (for Hero scroll target)
- [ ] Create form state:
  ```typescript
  let email = $state('');
  let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
  let errorMessage = $state('');
  ```
- [ ] Create email input field:
  - Label: "Email address"
  - Input type: email
  - Required attribute
  - Placeholder: "you@example.com"
- [ ] Create submit button:
  - Text: "Download Free Templates"
  - Loading state: Show spinner when status === 'loading'
  - Disabled when loading
- [ ] Implement client-side validation:
  ```typescript
  function validateEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  ```
- [ ] Implement form submit handler:
  ```typescript
  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!validateEmail(email)) {
      status = 'error';
      errorMessage = 'Please enter a valid email';
      return;
    }
    status = 'loading';
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        status = 'success';
      } else {
        status = 'error';
        errorMessage = data.error || 'Something went wrong';
      }
    } catch (err) {
      status = 'error';
      errorMessage = 'Network error. Please try again.';
    }
  }
  ```
- [ ] Add success/error messages with Tailwind transitions
- [ ] Add background color (bg-slate-50)
- [ ] Add responsive spacing (py-16 md:py-24)

#### Validation (10 min)
- [ ] Test import in +page.svelte: `<Offer />`
- [ ] Visual check: Form renders, heading/subheading visible
- [ ] Test validation: Submit empty → error message
- [ ] Test validation: Submit invalid email → error message
- [ ] Test validation: Submit valid email → loading state
- [ ] Note: Backend wiring in Phase 6 (will get network error for now)
- [ ] DevTools console: 0 errors
- [ ] Run TypeScript check: `npm run check`

#### SSR Safety Check (5 min)
- [ ] Verify form submits without JS (progressive enhancement)
- [ ] Verify fetch wrapped in try/catch (handles client-only)
- [ ] Test SSR: `curl http://localhost:5173 | grep "offer"`
- [ ] View source: Form HTML visible

---

### Contact.svelte (30 min)

#### Implementation (20 min)
- [ ] Create `src/lib/components/Contact.svelte`
- [ ] Import `copy.json` (contact.heading)
- [ ] Reuse form pattern from Offer.svelte
- [ ] Create form state:
  ```typescript
  let name = $state('');
  let email = $state('');
  let message = $state('');
  let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
  let errorMessage = $state('');
  ```
- [ ] Create form fields:
  - Name input (required, max 100 chars)
  - Email input (required, email validation)
  - Message textarea (required, min 10 chars, max 1000 chars)
  - Honeypot field (hidden, bot protection):
    ```svelte
    <input type="text" name="website" style="display:none" tabindex="-1" autocomplete="off" />
    ```
- [ ] Create submit button (same pattern as Offer)
- [ ] Implement submit handler (POST to /api/contact)
- [ ] Add success/error messages
- [ ] Add responsive spacing (py-16 md:py-24)

#### Validation (10 min)
- [ ] Test import in +page.svelte: `<Contact />`
- [ ] Visual check: Form renders with 3 fields
- [ ] Test validation: Submit empty → error messages
- [ ] Test validation: Submit valid data → loading state
- [ ] DevTools console: 0 errors
- [ ] Run TypeScript check: `npm run check`

---

### CHECKPOINT 3: End of Phase 4 (10 min)
- [ ] All 6 components imported in +page.svelte
- [ ] Run dev server: `npm run dev`
- [ ] Test SSR: `curl -I http://localhost:5173` → 200 OK
- [ ] Visual check: All components visible
- [ ] Test Hero CTA: Scrolls to Offer section
- [ ] DevTools console: 0 errors
- [ ] Run quality gates:
  - [ ] `npm run check` → 0 errors
  - [ ] `npm run build` → SUCCESS
- [ ] Kill dev server

---

## Phase 5: Infrastructure (1 hour)

### Footer.svelte (20 min)

#### Implementation (15 min)
- [ ] Create `src/lib/components/Footer.svelte`
- [ ] Import `social-links.json` and `site-config.json`
- [ ] Create two-row layout:
  - Row 1: Social links (LinkedIn, Twitter, GitHub)
  - Row 2: Copyright notice "© 2025 {name}. All rights reserved."
  - Row 2: Privacy Policy + Terms links (placeholder hrefs for now)
- [ ] Add background color (bg-slate-900 text-white)
- [ ] Add responsive padding (py-8 px-4)
- [ ] Center content (max-w-7xl mx-auto)

#### Validation (5 min)
- [ ] Test import in +page.svelte: `<Footer />`
- [ ] Visual check: Links display, copyright visible
- [ ] Test links: Social URLs navigate correctly
- [ ] Run TypeScript check: `npm run check`

---

### Analytics.svelte (20 min)

#### CHECKPOINT 1: Documentation Fetch (5 min)
- [ ] Use Context7: `resolve-library-id "google tag manager"`
- [ ] Use Context7: `get-library-docs` (if GTM docs available)
- [ ] Review GTM TypeScript declaration patterns

#### Implementation (10 min)
- [ ] Create `src/lib/components/Analytics.svelte`
- [ ] Add TypeScript declaration:
  ```typescript
  declare global {
    interface Window {
      dataLayer: Array<Record<string, unknown>>;
    }
  }
  ```
- [ ] Implement GTM script injection:
  ```typescript
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';

  const gtmId = import.meta.env.PUBLIC_GTM_ID;

  onMount(() => {
    if (browser && gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'page_view' });

      // Inject GTM script
      const script = document.createElement('script');
      script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
      script.async = true;
      document.head.appendChild(script);
    }
  });
  ```
- [ ] CRITICAL: Verify NO console.log statements
- [ ] CRITICAL: Verify NO TypeScript `any` types

#### Validation (5 min)
- [ ] Test import in +page.svelte: `<Analytics />` (place at top)
- [ ] Run dev server with GTM_ID: Add to .env file
- [ ] DevTools: Check window.dataLayer exists
- [ ] DevTools console: 0 errors, 0 warnings
- [ ] Run: `grep -r "console.log" src/lib/components/Analytics.svelte` → 0 results
- [ ] Run: `grep -r ": any" src/lib/components/Analytics.svelte` → 0 results
- [ ] Run TypeScript check: `npm run check`

#### SSR Safety Check (5 min)
- [ ] Verify GTM script injection wrapped in onMount
- [ ] Verify no window access at module level
- [ ] Test SSR: Component renders empty on server
- [ ] View source: No GTM script in HTML (client-only)

---

### Polish Tasks (20 min)

#### Format & Audit (10 min)
- [ ] Run Prettier format: `npm run format`
- [ ] Verify 0 files changed (already formatted)
- [ ] Run npm audit: `npm audit`
- [ ] Update vulnerabilities: `npm update cookie esbuild`
- [ ] Test build after update: `npm run build`
- [ ] If build fails: Revert package-lock.json

#### Environment Variables (10 min)
- [ ] Create `.env.example` in project root
- [ ] Document all required env vars:
  ```bash
  # Supabase
  PUBLIC_SUPABASE_URL=
  PUBLIC_SUPABASE_ANON_KEY=
  SUPABASE_SERVICE_ROLE_KEY=

  # Resend
  RESEND_API_KEY=
  FROM_EMAIL=
  CONTACT_EMAIL=

  # Upstash Redis
  UPSTASH_REDIS_REST_URL=
  UPSTASH_REDIS_REST_TOKEN=

  # Analytics
  PUBLIC_GTM_ID=

  # App
  PUBLIC_APP_URL=
  LEAD_MAGNET_URL=
  ```
- [ ] Create local `.env` file (copy from .env.example)
- [ ] Add placeholder values for now (update in Phase 6)
- [ ] Verify .env in .gitignore

---

### CHECKPOINT 3: End of Phase 5 (10 min)
- [ ] All 9 components created
- [ ] Run dev server: `npm run dev`
- [ ] Visual check: Scroll through entire page
- [ ] Test Footer: Links work
- [ ] Test Analytics: window.dataLayer exists (DevTools)
- [ ] DevTools console: 0 errors
- [ ] Run quality gates:
  - [ ] `npm run check` → 0 errors
  - [ ] `npm run build` → SUCCESS
  - [ ] `npm run lint` → PASS
- [ ] Kill dev server

---

## Phase 6: Backend Integration (3 hours)

### Setup (30 min)

#### Supabase Setup (10 min)
- [ ] Create Supabase project (if not exists)
- [ ] Copy project URL → .env (PUBLIC_SUPABASE_URL)
- [ ] Copy anon key → .env (PUBLIC_SUPABASE_ANON_KEY)
- [ ] Copy service role key → .env (SUPABASE_SERVICE_ROLE_KEY)
- [ ] Test connection: Visit Supabase dashboard

#### Resend Setup (10 min)
- [ ] Create Resend account (if not exists)
- [ ] Verify domain or use resend.dev subdomain
- [ ] Generate API key → .env (RESEND_API_KEY)
- [ ] Set FROM_EMAIL and CONTACT_EMAIL in .env
- [ ] Test connection: Send test email via Resend dashboard

#### Upstash Setup (10 min)
- [ ] Create Upstash account (if not exists)
- [ ] Create Redis database
- [ ] Copy REST URL → .env (UPSTASH_REDIS_REST_URL)
- [ ] Copy REST token → .env (UPSTASH_REDIS_REST_TOKEN)
- [ ] Test connection: Use Upstash CLI or dashboard

---

### Database Schema (15 min)
- [ ] Open Supabase SQL Editor
- [ ] Run migration for `leads` table:
  ```sql
  CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    ip_address TEXT,
    user_agent TEXT
  );
  ```
- [ ] Run migration for `contacts` table:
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
- [ ] Verify tables created: Check Supabase Table Editor

---

### API Route 1: /api/signup (1 hour)

#### Implementation (45 min)
- [ ] Create `src/routes/api/signup/+server.ts`
- [ ] Import dependencies:
  ```typescript
  import { json } from '@sveltejs/kit';
  import type { RequestHandler } from './$types';
  import { z } from 'zod';
  import { supabase } from '$lib/server/supabase';
  import { checkRateLimit } from '$lib/server/ratelimit';
  ```
- [ ] Define Zod schema:
  ```typescript
  const signupSchema = z.object({
    email: z.string().email('Please enter a valid email address')
  });
  ```
- [ ] Implement POST handler:
  1. Parse request body
  2. Validate with Zod schema
  3. Get client IP (request.getClientAddress())
  4. Check rate limit: 3 signups/hour per IP
  5. Insert into Supabase `leads` table
  6. Send welcome email via Resend with PDF link
  7. Return success JSON
- [ ] Add error handling:
  - 400: Validation error
  - 429: Rate limit exceeded
  - 500: Server error (log to console, return generic message)
- [ ] CRITICAL: Never log email addresses or PII

#### Validation (15 min)
- [ ] Test with curl:
  ```bash
  curl -X POST http://localhost:5173/api/signup \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com"}' \
    -v
  ```
- [ ] Verify response: 200 + success message
- [ ] Check Supabase: Row inserted in `leads` table
- [ ] Check email: Welcome email received (check spam folder)
- [ ] Test rate limiting: Submit 4 times → 4th should return 429
- [ ] Test validation: Submit invalid email → 400 error
- [ ] DevTools Network: Verify API response format
- [ ] Run TypeScript check: `npm run check`

---

### API Route 2: /api/contact (1 hour)

#### Implementation (45 min)
- [ ] Create `src/routes/api/contact/+server.ts`
- [ ] Import dependencies (same as signup)
- [ ] Define Zod schema:
  ```typescript
  const contactSchema = z.object({
    name: z.string().min(1).max(100),
    email: z.string().email('Please enter a valid email address'),
    message: z.string().min(10).max(1000)
  });
  ```
- [ ] Implement POST handler:
  1. Parse request body
  2. Validate with Zod schema
  3. Get client IP
  4. Check rate limit: 5 contacts/day per IP
  5. Insert into Supabase `contacts` table
  6. Send notification email to CONTACT_EMAIL via Resend
  7. Return success JSON
- [ ] Add error handling (same as signup)
- [ ] CRITICAL: Never log PII

#### Validation (15 min)
- [ ] Test with curl:
  ```bash
  curl -X POST http://localhost:5173/api/contact \
    -H "Content-Type: application/json" \
    -d '{"name":"Test User","email":"test@example.com","message":"Hello this is a test message"}' \
    -v
  ```
- [ ] Verify response: 200 + success message
- [ ] Check Supabase: Row inserted in `contacts` table
- [ ] Check email: Notification email received at CONTACT_EMAIL
- [ ] Test rate limiting: Submit 6 times → 6th should return 429
- [ ] Test validation: Submit short message → 400 error
- [ ] Run TypeScript check: `npm run check`

---

### Frontend Integration (30 min)

#### Wire Offer.svelte (15 min)
- [ ] Verify fetch URL: `/api/signup` (correct)
- [ ] Test form submission:
  - Submit valid email
  - Verify loading state shows
  - Verify success message shows
  - Verify email received
  - Check Supabase for row
- [ ] Test error handling:
  - Submit invalid email → validation error
  - Submit same email twice → duplicate error (if UNIQUE constraint)
- [ ] Test rate limiting: Submit 4 times → error message

#### Wire Contact.svelte (15 min)
- [ ] Verify fetch URL: `/api/contact` (correct)
- [ ] Test form submission:
  - Submit valid data
  - Verify loading state shows
  - Verify success message shows
  - Verify notification email received
  - Check Supabase for row
- [ ] Test error handling:
  - Submit short message → validation error
  - Submit without name → validation error
- [ ] Test rate limiting: Submit 6 times → error message

---

### CHECKPOINT 4: End of Phase 6 (15 min)
- [ ] Run dev server: `npm run dev`
- [ ] Test signup flow end-to-end:
  - Fill Offer form with real email
  - Submit
  - Verify email received
  - Check Supabase `leads` table
- [ ] Test contact flow end-to-end:
  - Fill Contact form with real data
  - Submit
  - Verify notification email received
  - Check Supabase `contacts` table
- [ ] DevTools console: 0 errors
- [ ] Run quality gates:
  - [ ] `npm run check` → 0 errors
  - [ ] `npm run build` → SUCCESS
  - [ ] `npm run lint` → PASS
- [ ] Kill dev server

---

## Phase 7: Production Polish & Deploy (1.5 hours)

### Component Assembly (15 min)

#### Final +page.svelte (10 min)
- [ ] Open `src/routes/+page.svelte`
- [ ] Remove scaffold content
- [ ] Import all 9 components
- [ ] Add components in order:
  ```svelte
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
- [ ] Update `<svelte:head>`:
  - Title: "50 Agent-Ready Prompt & Workflow Templates – Chudi Nnorukam"
  - Description: "Stop prompting from scratch. Get 50 ready-to-run templates built for solopreneurs by an AI Systems Architect."

#### Validation (5 min)
- [ ] Run dev server: `npm run dev`
- [ ] Visual check: All 9 components render in order
- [ ] Scroll through entire page: No layout issues
- [ ] DevTools console: 0 errors
- [ ] Test responsive: Mobile, tablet, desktop views
- [ ] Kill dev server

---

### Final Testing (30 min)

#### Quality Gates (10 min)
- [ ] Run TypeScript check: `npm run check` → 0 errors
- [ ] Run production build: `npm run build` → SUCCESS
- [ ] Run lint check: `npm run lint` → PASS
- [ ] Run format check: `npm run format` → 0 files changed

#### Localhost Testing (10 min)
- [ ] Start dev server: `npm run dev`
- [ ] Test signup form:
  - Submit valid email
  - Verify success message
  - Check email received
  - Check Supabase row
- [ ] Test contact form:
  - Submit valid data
  - Verify success message
  - Check email received
  - Check Supabase row
- [ ] Test all links:
  - Hero CTA scrolls to Offer
  - Social links navigate
  - Project links navigate (if any)
- [ ] Test responsive design:
  - Mobile (375px): All components stack properly
  - Tablet (768px): Grids show 2 columns
  - Desktop (1280px): Grids show 3 columns
- [ ] DevTools console: 0 errors, 0 warnings

#### Lighthouse Audit (10 min)
- [ ] Run production build: `npm run build`
- [ ] Start preview server: `npm run preview`
- [ ] Open http://localhost:4173 in Chrome
- [ ] Open DevTools → Lighthouse tab
- [ ] Run audit (Desktop mode)
- [ ] Verify scores:
  - [ ] Performance ≥85
  - [ ] Accessibility ≥90
  - [ ] Best Practices ≥90
  - [ ] SEO ≥90
- [ ] If scores low: Review suggestions, fix critical issues
- [ ] Kill preview server

---

### Deployment (30 min)

#### Vercel Environment Variables (10 min)
- [ ] Open Vercel dashboard
- [ ] Navigate to Project → Settings → Environment Variables
- [ ] Add all variables from .env.example:
  - [ ] PUBLIC_SUPABASE_URL
  - [ ] PUBLIC_SUPABASE_ANON_KEY
  - [ ] SUPABASE_SERVICE_ROLE_KEY
  - [ ] RESEND_API_KEY
  - [ ] FROM_EMAIL
  - [ ] CONTACT_EMAIL
  - [ ] UPSTASH_REDIS_REST_URL
  - [ ] UPSTASH_REDIS_REST_TOKEN
  - [ ] PUBLIC_GTM_ID
  - [ ] PUBLIC_APP_URL (production URL)
  - [ ] LEAD_MAGNET_URL (production URL + /downloads/...)
- [ ] Set environment: Production, Preview, Development (check all)
- [ ] Save variables

#### Git Commit & Push (10 min)
- [ ] Stage all files: `git add .`
- [ ] Verify staged files:
  ```bash
  git status
  # Should show:
  # - src/lib/data/ (7 JSON files + index.ts)
  # - src/lib/components/ (9 Svelte files)
  # - src/routes/api/ (2 API routes)
  # - src/routes/+page.svelte (updated)
  # - .env.example (created)
  # - package-lock.json (updated dependencies)
  ```
- [ ] Verify NOT staged: .env (should be in .gitignore)
- [ ] Commit with message:
  ```bash
  git commit -m "Complete portfolio revamp - Labs 2-7 implementation

  - Created data layer (7 JSON files from brand-profile.md)
  - Implemented 9 components (Hero, About, Experience, Projects, Benefits, Offer, Contact, Footer, Analytics)
  - Integrated Supabase (leads + contacts tables)
  - Integrated Resend (email delivery)
  - Integrated Upstash Redis (rate limiting)
  - Added API routes (/api/signup, /api/contact) with Zod validation
  - All components SSR-safe (zero client-side import errors)
  - Lighthouse scores: Performance 85+, Accessibility 90+
  - Production readiness: 90/100

  Generated with Claude Code (https://claude.com/claude-code)
  Co-Authored-By: Claude <noreply@anthropic.com>"
  ```
- [ ] Push to main branch: `git push origin main`

#### Vercel Deployment Verification (10 min)
- [ ] Open Vercel dashboard
- [ ] Check deployment status: Should auto-deploy from main branch
- [ ] Wait for build to complete (usually 2-3 minutes)
- [ ] Check build logs: Verify SUCCESS, no errors
- [ ] Copy preview URL (e.g., https://[project].vercel.app)
- [ ] Open preview URL in browser

---

### Production Validation (15 min - CHECKPOINT 5)

#### Visual Verification (5 min)
- [ ] Compare production vs localhost side-by-side
- [ ] Verify identical layout
- [ ] Verify all components visible
- [ ] Verify no missing images/content
- [ ] Scroll through entire page

#### Functional Testing (5 min)
- [ ] Test signup form:
  - Submit with real email
  - Verify success message
  - Check email received
  - Check Supabase for row
- [ ] Test contact form:
  - Submit with real data
  - Verify success message
  - Check notification email received
  - Check Supabase for row
- [ ] Test all links:
  - Hero CTA scrolls
  - Social links navigate
  - Footer links work

#### Technical Verification (5 min)
- [ ] Test SSR: `curl -I https://[project].vercel.app` → 200 OK
- [ ] View source: Verify components render on server
- [ ] DevTools console: 0 errors, 0 warnings
- [ ] DevTools Network: Check API calls succeed
- [ ] Test responsive: Mobile, tablet, desktop
- [ ] Run Lighthouse audit on production:
  - [ ] Performance ≥85
  - [ ] Accessibility ≥90

---

### Optional: Assets (15 min - Can Skip for MVP)

#### Lead Magnet PDF (10 min)
- [ ] Create 50-prompt-templates.pdf (use Canva/Figma)
- [ ] Upload to `static/downloads/`
- [ ] Update LEAD_MAGNET_URL in .env and Vercel
- [ ] Test download link in welcome email

#### OG Images (5 min)
- [ ] Create og-image.png (1200x630) with headline
- [ ] Upload to `static/images/`
- [ ] Add to `<svelte:head>`:
  ```svelte
  <meta property="og:image" content="/images/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="/images/og-image.png" />
  ```
- [ ] Test: Share URL on Twitter/LinkedIn, verify image shows

---

## Success Criteria Verification

### Build Validation
- [ ] ✅ `npm run check`: 0 errors
- [ ] ✅ `npm run build`: SUCCESS
- [ ] ✅ `npm run lint`: PASS

### Localhost Validation
- [ ] ✅ HTTP 200 (not 500)
- [ ] ✅ All 9 components visible
- [ ] ✅ Forms validate correctly
- [ ] ✅ DevTools console: 0 errors

### Production Validation
- [ ] ✅ Vercel deploy: SUCCESS
- [ ] ✅ Matches localhost exactly
- [ ] ✅ Forms submit successfully
- [ ] ✅ Emails delivered via Resend
- [ ] ✅ Database rows created in Supabase

### Content Validation
- [ ] ✅ All text from brand-profile.md (verbatim)
- [ ] ✅ Voice/tone consistent
- [ ] ✅ No placeholder copy

### Performance Validation
- [ ] ✅ Lighthouse Performance ≥85
- [ ] ✅ Lighthouse Accessibility ≥90
- [ ] ✅ Bundle size <250 kB

---

## Final Deliverables Checklist

### Data Files (7/7)
- [ ] src/lib/data/site-config.json
- [ ] src/lib/data/social-links.json
- [ ] src/lib/data/projects.json
- [ ] src/lib/data/experience.json
- [ ] src/lib/data/skills.json
- [ ] src/lib/data/benefits.json
- [ ] src/lib/data/copy.json
- [ ] src/lib/data/index.ts (types + exports)

### Components (9/9)
- [ ] src/lib/components/Hero.svelte
- [ ] src/lib/components/About.svelte
- [ ] src/lib/components/Experience.svelte
- [ ] src/lib/components/Projects.svelte
- [ ] src/lib/components/Benefits.svelte
- [ ] src/lib/components/Offer.svelte
- [ ] src/lib/components/Contact.svelte
- [ ] src/lib/components/Footer.svelte
- [ ] src/lib/components/Analytics.svelte

### API Routes (2/2)
- [ ] src/routes/api/signup/+server.ts
- [ ] src/routes/api/contact/+server.ts

### Configuration (3/3)
- [ ] .env.example
- [ ] src/routes/+page.svelte (updated)
- [ ] Vercel environment variables (set)

### Database (2/2)
- [ ] Supabase `leads` table (created)
- [ ] Supabase `contacts` table (created)

### Documentation (Optional)
- [ ] README.md (updated with project description)
- [ ] ARCHITECTURE.md (updated with implementation notes)

---

## Task Summary

**Total Tasks:** 157
**Completed:** 0
**Remaining:** 157

**Time Estimate:** 14 hours over 3 days

**Next Action:** Begin Phase 1 - Create src/lib/data/ directory
