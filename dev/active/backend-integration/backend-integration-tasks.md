# Backend Integration Tasks

**Created**: 2025-11-14

---

## Phase 1: Foundation & Service Setup

- [ ] Install backend dependencies
  - Command: `npm install @supabase/supabase-js resend @upstash/redis @upstash/ratelimit`
  - Verify: `ls node_modules/@supabase node_modules/resend node_modules/@upstash`
  - Success: All packages present in node_modules

- [ ] Create Supabase project and configure
  - Sign up: https://supabase.com → New Project
  - Project name: "prompt-pack-landing"
  - Region: US West (closest to Vercel)
  - Database password: Generate strong password, save to password manager
  - Copy keys: Project URL, anon key, service role key
  - Save to: .env.local (create file, never commit)

- [ ] Run database schema SQL in Supabase
  - Navigate: Supabase Dashboard → SQL Editor → New Query
  - Copy: SQL from ARCHITECTURE.md lines 94-170 (3 tables + RLS)
  - Execute: Click "Run" button
  - Verify: Table Editor shows email_subscribers, contact_submissions, analytics_events (0 rows each)
  - Verify: Database → Policies shows RLS enabled on all 3 tables

- [ ] Set up Resend email service
  - Sign up: https://resend.com
  - Add domain: chudinnorukam.com
  - DNS: Add SPF, DKIM records (provided by Resend)
  - Verify: Wait for DNS propagation (green checkmark in dashboard)
  - API key: Generate in Settings → API Keys → Create
  - Test: Use curl to send test email (example in Resend docs)
  - Save key: Add RESEND_API_KEY to .env.local

- [ ] Set up Upstash Redis for rate limiting
  - Sign up: https://upstash.com
  - Create database: "prompt-pack-rate-limit"
  - Region: US West (low latency to Vercel)
  - Copy: REST URL + REST Token (in dashboard)
  - Test: Use curl to SET/GET a test key
  - Save: Add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN to .env.local

- [ ] Configure local environment variables
  - Create: .env.local in project root
  - Add all 11 variables (see .env.example)
  - Verify: Start dev server, check `console.log(process.env.PUBLIC_SUPABASE_URL)` returns URL
  - Update: .env.example if any variables added/changed
  - Security check: .gitignore includes .env.local

---

## Phase 2: Backend Services Implementation

- [ ] Create Supabase client utility
  - File: `src/lib/server/supabase.ts`
  - Import: `createClient` from @supabase/supabase-js
  - Initialize: Use SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY from env
  - Export: `supabase` client instance
  - Add type: `Database` interface for type-safe queries (optional for MVP)
  - Error handling: Wrap queries in try-catch, return typed errors
  - Test: Import in API route, verify connection

- [ ] Create rate limiting utility with Upstash
  - File: `src/lib/server/ratelimit.ts`
  - Import: `Ratelimit` from @upstash/ratelimit, `Redis` from @upstash/redis
  - Create: `signupRateLimit` instance (3 requests per 1 hour)
  - Create: `contactRateLimit` instance (5 requests per 1 day)
  - Prefix: Use 'ratelimit:signup:' and 'ratelimit:contact:' for Redis keys
  - Export: Both rate limit instances
  - Test: Call `.limit(clientIP)`, verify returns `{ success, remaining }`

- [ ] Create get-client-ip helper utility
  - File: `src/lib/server/get-client-ip.ts`
  - Function: `getClientIP(request: Request): string`
  - Check headers: x-forwarded-for (Vercel), x-real-ip, fallback to 'unknown'
  - Parse: Split x-forwarded-for by comma, take first IP
  - Return: String IP address for rate limiting
  - Test: Log IP from dev request, verify returns valid IP or 'unknown'

- [ ] Create email service with Resend
  - File: `src/lib/server/email.ts`
  - Import: `Resend` from 'resend'
  - Initialize: `new Resend(RESEND_API_KEY)` from env
  - Function: `sendWelcomeEmail(email: string, name?: string)` → Promise<boolean>
  - Template: Use text from ARCHITECTURE.md lines 370-396 (adjusted for plain text)
  - Function: `sendContactNotification(submission)` → sends to CONTACT_EMAIL
  - Function: `sendContactConfirmation(email, name)` → sends to user
  - Error handling: Try-catch, log error, return false (don't throw)
  - Test: Call function with test email, verify delivery

- [ ] Write email templates (plain text for MVP)
  - Welcome email: "Hi {name},\n\nThanks for grabbing the 50 Agent-Ready Prompt & Workflow Templates...\n\n[full text from ARCHITECTURE.md]"
  - Contact notification: "New Contact Form Submission\n\nFrom: {name} ({email})\nProject: {project}\n..."
  - Contact confirmation: "Hi {name},\n\nI got your message about: \"{project}\"...\n\nI'll review this and get back to you within 24-48 hours.\n\n– Chudi"
  - Subject lines: "Your 50 Prompt Templates", "New Contact: {name}", "Thanks for reaching out"
  - Store: As template strings in email.ts (can extract to files later)

---

## Phase 3: API Route Integration

- [ ] Update /api/signup/+server.ts with backend services
  - Import: `supabase` from '$lib/server/supabase'
  - Import: `signupRateLimit` from '$lib/server/ratelimit'
  - Import: `getClientIP` from '$lib/server/get-client-ip'
  - Import: `sendWelcomeEmail` from '$lib/server/email'
  - Step 1: Extract client IP from request
  - Step 2: Check rate limit, return 429 if exceeded
  - Step 3: Check existing subscriber (query Supabase by email)
  - Step 4: If exists, return success (idempotent, don't re-send email)
  - Step 5: Insert new subscriber record with metadata (source, opted_in_at, etc.)
  - Step 6: Send welcome email via Resend
  - Step 7: Return success response with appropriate message
  - Remove: ALL console.log statements (lines 29, 90) → environment-gated only
  - Error handling: Generic messages to client, detailed logs server-side

- [ ] Update /api/contact/+server.ts with backend services
  - Import: `supabase`, `contactRateLimit`, `getClientIP`, email functions
  - Step 1: Extract client IP from request
  - Step 2: Check rate limit (5 per day), return 429 if exceeded
  - Step 3: Insert contact submission to Supabase (contact_submissions table)
  - Step 4: Send notification email to you (CONTACT_EMAIL env var)
  - Step 5: Send confirmation email to user
  - Step 6: Track analytics event (optional, can skip for MVP)
  - Step 7: Return success response
  - Remove: ALL console.log statements (lines 37-40, 62)
  - Error handling: Don't expose internal errors, log to Vercel

- [ ] Add honeypot field validation (bot protection)
  - Update: Zod schemas in both API routes
  - Add: `website: z.string().optional()` (honeypot field)
  - Server logic: `if (body.website) return json({ success: true })` (fake success, don't process)
  - Update: Offer.svelte and Contact.svelte forms
  - Add hidden field: `<input type="text" name="website" style="display:none" tabindex="-1" autocomplete="off" />`
  - Test: Fill honeypot → verify returns 200 but no email sent

- [ ] Test API routes end-to-end
  - Test 1: Submit signup form → verify email received in inbox
  - Test 2: Check Supabase → verify record in email_subscribers table
  - Test 3: Submit same email again → verify idempotent (no duplicate)
  - Test 4: Submit 4 signups rapidly → verify 4th returns 429 (rate limit)
  - Test 5: Submit contact form → verify 2 emails received (notification + confirmation)
  - Test 6: Check Supabase → verify record in contact_submissions table
  - Test 7: Fill honeypot → verify fake success, no emails sent
  - Test 8: Invalid email → verify 400 error with clear message

---

## Phase 4: Production Hardening

- [ ] Fix TypeScript `any` types in Analytics.svelte
  - Create: `src/app.d.ts` (if doesn't exist)
  - Add: Global Window interface with dataLayer type
    ```typescript
    declare global {
      interface Window {
        dataLayer: Array<Record<string, unknown>>;
      }
    }
    ```
  - Update: `src/lib/components/Analytics.svelte` lines 21, 27, 43
  - Replace: `(window as any).dataLayer` with `window.dataLayer`
  - Verify: `npm run check` passes with no `any` errors

- [ ] Remove console.logs from all components
  - File: `src/lib/components/Analytics.svelte` (lines 16, 22, 40)
  - Wrap: `if (import.meta.env.DEV) { console.log('[Analytics]', message) }`
  - File: `src/lib/components/Offer.svelte`
  - Search: grep for console.error, replace with env-gated version
  - File: `src/lib/components/Contact.svelte`
  - Same: wrap console statements in DEV check
  - Verify: `rg "console\.(log|error|warn)" src/` → should show only DEV-wrapped logs

- [ ] Add CORS headers to API routes
  - File: Both `src/routes/api/signup/+server.ts` and `contact/+server.ts`
  - Add: `export const OPTIONS: RequestHandler = async () => { ... }`
  - Headers: Access-Control-Allow-Origin (use PUBLIC_APP_URL from env)
  - Headers: Access-Control-Allow-Methods: POST, OPTIONS
  - Headers: Access-Control-Allow-Headers: Content-Type
  - Return: `new Response(null, { status: 204, headers })`
  - Test: `curl -X OPTIONS http://localhost:5173/api/signup` → verify 204

- [ ] Fix npm vulnerabilities
  - Run: `npm audit` to see current vulnerabilities
  - Run: `npm audit fix` (try non-breaking first)
  - If needed: `npm audit fix --force` (test thoroughly after)
  - Test: `npm run check && npm run build && npm test`
  - Verify: `npm audit` shows 0 critical/high vulnerabilities
  - Note: Low/moderate vulnerabilities acceptable if dev-only or false positives

---

## Phase 5: Data Files & Content Migration

- [ ] Create src/lib/data/site-config.json
  - Extract: brand-profile.md lines 1-25 (brand summary, mission, values)
  - Fields: `{ name, title, tagline, description, email, url, linkedin, github, twitter }`
  - Lead magnet: `{ title, subtitle, description, fileUrl }` (lines 89-100)
  - Format: Valid JSON, use double quotes
  - Create: TypeScript interface `SiteConfig` in same file or types.ts
  - Verify: Import in Hero.svelte, use tagline → `npm run build` succeeds

- [ ] Create src/lib/data/projects.json
  - Extract: brand-profile.md lines 26-55 (key projects section)
  - Featured projects (5 total):
    1. claude-code-agent-training (GitHub, AI Infrastructure)
    2. code-quality-audit (DevOps, Quality Architect)
    3. prompt-pack-landing (Full-Stack, current site)
    4. shiftease (SaaS, shift scheduling)
    5. vibe-poster-scheduler (AI + Automation, social scheduler)
  - Fields per project: `{ id, name, category, role, description, achievements[], tech[], github?, url?, featured }`
  - Type: `interface Project { ... }`
  - Verify: Import in SocialProof.svelte, filter featured:true

- [ ] Create src/lib/data/experience.json
  - Extract: brand-profile.md lines 66-196 (experiences section)
  - Work history:
    - AI Systems & Micro-SaaS Architect (Jul 2025 - Present)
    - AI Prompt Engineer (Jan 2023 - Aug 2025)
  - Education:
    - UC Berkeley, BA Data Science (2017-2025)
  - Fields: `{ type: 'work'|'education', title, company?, location, startDate, endDate?, description, achievements[] }`
  - Type: `interface Experience { ... }`
  - Verify: Import in Experience.svelte, render timeline

- [ ] Create src/lib/data/skills.json
  - Extract: brand-profile.md lines 56-65 (skills & expertise)
  - Categories:
    - Prompt & Agent Architecture / Optimization
    - Micro-SaaS Development
    - Full-Stack / Integration Engineering
    - SEO & Content Strategy
    - Systems Thinking & DevOps
  - Fields: `{ category, skills: string[] }`
  - Type: `interface SkillCategory { ... }`
  - Verify: Can be used in About.svelte or separate Skills section

- [ ] Create src/lib/data/social-links.json
  - Extract: brand-profile.md lines 105-106 (email, LinkedIn)
  - Links: LinkedIn, GitHub, Twitter/X, Email
  - Fields: `{ platform, url, icon?, label }[]`
  - Type: `interface SocialLink { ... }`
  - Purpose: Single source of truth (used in About, Footer, Contact)
  - Verify: Import in Footer.svelte, render social icons

- [ ] Update components to import and use data files
  - Hero.svelte: Import site-config, use `config.tagline` instead of hard-coded
  - About.svelte: Import social-links, map to social icons
  - Experience.svelte: Import experience, render timeline from data
  - SocialProof.svelte: Import projects, filter `featured: true`, render carousel
  - Footer.svelte: Import social-links, render footer social icons
  - Verify: No hard-coded content strings remain (except labels/UI text)
  - Test: `npm run build` succeeds, content renders correctly

---

## Progress Summary

**Total Tasks**: 35
**Completed**: 0
**In Progress**: 0
**Remaining**: 35

**Completion**: 0%

**Phase Breakdown:**
- Phase 1 (Foundation): 6 tasks
- Phase 2 (Backend Services): 5 tasks
- Phase 3 (API Integration): 4 tasks
- Phase 4 (Production Hardening): 4 tasks
- Phase 5 (Data Files): 6 tasks

**Estimated Time Remaining**: 11 hours
- Phase 1: 2 hours
- Phase 2: 3 hours
- Phase 3: 2 hours
- Phase 4: 2 hours
- Phase 5: 2 hours

**Last Updated**: 2025-11-14T15:50:00Z
