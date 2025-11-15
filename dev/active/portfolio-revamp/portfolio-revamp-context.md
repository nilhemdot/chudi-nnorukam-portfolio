# Portfolio Revamp - Context & Key Decisions

**Project:** prompt-pack-landing
**Task:** Lab 1 Scaffold → Production Portfolio
**Created:** 2025-11-15
**Status:** Planning Complete, Ready to Implement

---

## Current State Snapshot

### Codebase Status (Commit: a2914e1)
- **Working:** Lab 1 scaffold only
- **Components:** 0/9 implemented (scaffold in +page.svelte)
- **Data Files:** 0/7 created (no src/lib/data/ directory)
- **API Routes:** 0/2 implemented (server utils exist but unused)
- **Build:** ✅ SUCCESS (TypeScript strict, zero errors)
- **Bundle Size:** 27.56 kB (target: <250 kB) ✅
- **Code Quality:** ✅ Zero console.logs, zero `any` types
- **Readiness Score:** 35/100

### Previous Failure (Why We Reverted)
**Commits 863eec1 – 01772c1:** All broke with HTTP 500 SSR errors

**Root Cause:**
```typescript
// ❌ This pattern broke SSR in Labs 2-7
import { goto } from '$app/navigation';  // Module-level import

function handleClick() {
  goto('/success');  // Crashes on server render
}
```

**Lesson Learned:** ALWAYS use `browser` checks or dynamic imports for client-only APIs.

---

## Key Files Reference

### Content Source (Single Source of Truth)
**File:** `/Users/chudinnorukam/Projects/prompt-pack-landing/brand-profile.md`
**Purpose:** All portfolio content, messaging, voice guidelines

**Extract From:**
- Lines 3-6: Brand summary (for Hero, About)
- Lines 8-12: Voice & tone (for all copy)
- Lines 14-17: Mission (for About bio)
- Lines 19-24: Core values (for Benefits component)
- Lines 26-31: Projects (for Projects component)
- Lines 33-40: Skills (for skills.json)
- Lines 42-48: Experience (for Experience component)
- Lines 57-67: Funnel integration (for Offer component)

---

### Configuration Files
1. **`/Users/chudinnorukam/Projects/prompt-pack-landing/package.json`**
   - Scripts: dev, build, check, lint, format, test
   - Dependencies: Svelte 5.2.9, SvelteKit 2.12.1, Zod 3.24.1

2. **`/Users/chudinnorukam/Projects/prompt-pack-landing/tsconfig.json`**
   - `strict: true` (enforces type safety)
   - Aliases: `$lib`, `$components` (use for imports)

3. **`/Users/chudinnorukam/Projects/prompt-pack-landing/tailwind.config.ts`**
   - Plugins: @tailwindcss/typography
   - Theme: Slate color palette (primary)

4. **`/Users/chudinnorukam/Projects/prompt-pack-landing/svelte.config.js`**
   - Adapter: @sveltejs/adapter-vercel
   - Preprocess: Tailwind, TypeScript

---

### Existing Utilities (Reuse These)
1. **`src/lib/utils.ts`**
   - `cn()` function (clsx + tailwind-merge)
   - Use for conditional Tailwind classes

2. **`src/lib/server/supabase.ts`**
   - Supabase client initialized
   - Import for API routes (Phase 6)

3. **`src/lib/server/ratelimit.ts`**
   - Rate limiting logic (Upstash Redis)
   - Import for API routes (Phase 6)

---

## Architecture Decisions

### Data Layer Strategy (Phase 1)
**Decision:** JSON files in `src/lib/data/` instead of inline TypeScript objects

**Rationale:**
- Easier to update content without touching code
- Non-developers can edit JSON
- Clearer separation of content vs. logic
- TypeScript types inferred from JSON structure

**Structure:**
```
src/lib/data/
├── index.ts           # Exports all data with types
├── site-config.json   # Global metadata
├── social-links.json  # Social media URLs
├── projects.json      # Portfolio projects
├── experience.json    # Work/education timeline
├── skills.json        # Technical expertise
├── benefits.json      # Value propositions
└── copy.json          # Headlines, CTAs, section text
```

---

### Component Strategy (Phases 2-5)
**Decision:** Svelte 5 runes + SSR-safe patterns

**Patterns to Use:**
```typescript
// ✅ State management
let count = $state(0);
let doubled = $derived(count * 2);

// ✅ Side effects (replaces onMount)
$effect(() => {
  if (browser) {
    // Client-only code
  }
});

// ✅ Event handlers
function handleClick() {
  if (browser) {
    // Safe to use client APIs
  }
}
```

**Patterns to AVOID:**
```typescript
// ❌ Module-level client imports
import { goto } from '$app/navigation';
import { page } from '$app/stores';

// ❌ Accessing window at module level
const width = window.innerWidth;  // Crashes SSR
```

---

### Styling Strategy
**Decision:** Tailwind utility classes + custom CSS for animations

**Rationale:**
- No CSS-in-JS libraries (reduces bundle size)
- Tailwind provides responsive + dark mode out of box
- Custom animations via Tailwind `@apply` if needed

**Example:**
```svelte
<div class="bg-gradient-to-br from-slate-50 to-slate-100">
  <h1 class="text-4xl font-bold text-slate-900 md:text-5xl lg:text-6xl">
    {headline}
  </h1>
</div>
```

---

### Form Handling Strategy (Phase 4)
**Decision:** Client-side validation + server-side Zod validation

**Flow:**
1. User submits form
2. Client validates (email format, required fields)
3. POST to /api/signup or /api/contact
4. Server validates with Zod schema
5. Server checks rate limit (Upstash)
6. Server stores in Supabase
7. Server sends email via Resend
8. Client shows success/error state

**Why Both Client + Server Validation:**
- Client: Instant feedback (UX)
- Server: Security (never trust client)

---

### Backend Integration Strategy (Phase 6)
**Decision:** Supabase (database) + Resend (email) + Upstash (rate limiting)

**Alternatives Considered:**
- PostgreSQL directly (rejected: harder to deploy)
- SendGrid (rejected: Resend has better DX)
- In-memory rate limiting (rejected: doesn't persist across deploys)

**Why This Stack:**
- Supabase: Free tier, auto-generates TypeScript types, built-in auth (future)
- Resend: 100 emails/day free, React email templates support
- Upstash: Serverless Redis, free tier sufficient for MVP

---

## Critical SSR Safety Rules

### NEVER Do This
```typescript
// ❌ Module-level client imports
import { goto } from '$app/navigation';
import { page } from '$app/stores';

// ❌ Access window/document at module level
const width = window.innerWidth;

// ❌ Import browser-only libraries at module level
import Chart from 'chart.js';  // Crashes SSR
```

### ALWAYS Do This
```typescript
// ✅ Check browser before using client APIs
import { browser } from '$app/environment';

if (browser) {
  window.scrollTo(0, 0);
}

// ✅ Dynamic imports for client-only code
async function loadChart() {
  if (browser) {
    const Chart = await import('chart.js');
    // Use Chart here
  }
}

// ✅ Use onMount for client initialization
import { onMount } from 'svelte';

onMount(() => {
  // This only runs on client
  return () => {
    // Cleanup
  };
});

// ✅ Use $effect with browser check (Svelte 5 preferred)
$effect(() => {
  if (browser) {
    // Client-only side effect
  }
});
```

---

## Component-Specific Notes

### Hero.svelte (Phase 2)
**Data Source:** copy.json (hero.headline, hero.subheadline, hero.cta)
**Key Features:**
- Gradient background (Tailwind: from-slate-50 to-slate-100)
- CTA button scrolls to Offer section (use scrollIntoView with browser check)
- Responsive typography (text-4xl → md:text-5xl → lg:text-6xl)

**SSR Safety:**
- Scroll behavior wrapped in browser check
- No client-side routing (goto)

---

### About.svelte (Phase 2)
**Data Source:** copy.json (about.bio), site-config.json (name, title)
**Key Features:**
- Two-column layout (profile photo left, bio + stats right)
- Profile photo: `/static/images/chudi-profile-800.jpg` (lazy load)
- Stats sidebar: "60+ Prompt Systems", "5 Micro-SaaS Products", "3 Years Experience"

**SSR Safety:**
- Image uses native `<img>` tag (no client libraries)
- Lazy loading via `loading="lazy"` (SSR-safe)

---

### Experience.svelte (Phase 2)
**Data Source:** experience.json
**Key Features:**
- Vertical timeline with connector lines (CSS)
- Fade-in animations on scroll (Intersection Observer)
- Timeline entries: Company, role, dates, highlights

**SSR Safety:**
- Intersection Observer wrapped in onMount or $effect with browser check
- Timeline renders static HTML on server (animations client-only)

---

### Projects.svelte (Phase 3)
**Data Source:** projects.json
**Key Features:**
- Grid layout (1 column mobile, 2 tablet, 3 desktop)
- Project cards: Title, description, tech stack, link
- Hover effects (Tailwind scale transform)

**SSR Safety:**
- No client-side carousel libraries (use CSS Grid)
- Hover effects pure CSS (no JS)

---

### Benefits.svelte (Phase 4)
**Data Source:** benefits.json (extracted from brand-profile.md Core Values)
**Key Features:**
- 3-column grid (stack on mobile)
- Icon + title + description per benefit

**SSR Safety:**
- Pure static content (no client code)

---

### Offer.svelte (Phase 4)
**Data Source:** copy.json (offer.heading, offer.subheading, offer.cta)
**Key Features:**
- Email input + submit button
- Client validation (email format)
- Loading/success/error states (Svelte 5 $state)
- POST to /api/signup

**SSR Safety:**
- Form submits without JS (progressive enhancement)
- Fetch API wrapped in browser check
- Form action fallback: `action="/api/signup"` (works without JS)

---

### Contact.svelte (Phase 4)
**Data Source:** copy.json (contact.heading)
**Key Features:**
- Name, email, message fields
- Honeypot field (bot protection)
- Zod validation (shared with backend)
- POST to /api/contact

**SSR Safety:**
- Same as Offer.svelte

---

### Footer.svelte (Phase 5)
**Data Source:** social-links.json, site-config.json (name)
**Key Features:**
- Social links (LinkedIn, Twitter, GitHub)
- Copyright notice
- Privacy Policy + Terms links (placeholder for now)

**SSR Safety:**
- Pure static content

---

### Analytics.svelte (Phase 5)
**Data Source:** Environment variable (PUBLIC_GTM_ID)
**Key Features:**
- Google Tag Manager script injection
- Track page views, form submissions
- Proper TypeScript types for window.dataLayer

**SSR Safety:**
- Script injection wrapped in onMount or $effect with browser check
- NO console.log statements
- NO TypeScript `any` types
- Declare global Window interface for dataLayer

**TypeScript Declaration:**
```typescript
declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
  }
}
```

---

## API Routes Architecture (Phase 6)

### /api/signup/+server.ts
**Purpose:** Handle email signups for lead magnet

**Flow:**
1. Parse request body
2. Validate with Zod schema: `{ email: string }`
3. Check rate limit: 3 signups/hour per IP (Upstash)
4. Store in Supabase `leads` table
5. Send welcome email with PDF link via Resend
6. Return JSON: `{ success: true }` or `{ error: string }`

**Error Codes:**
- 400: Validation error (invalid email)
- 429: Rate limit exceeded
- 500: Server error (Supabase/Resend failure)

**Database Table:**
```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT
);
```

---

### /api/contact/+server.ts
**Purpose:** Handle contact form submissions

**Flow:**
1. Parse request body
2. Validate with Zod schema: `{ name: string, email: string, message: string }`
3. Check rate limit: 5 contacts/day per IP (Upstash)
4. Store in Supabase `contacts` table
5. Send notification email to CONTACT_EMAIL via Resend
6. Return JSON: `{ success: true }` or `{ error: string }`

**Error Codes:**
- 400: Validation error
- 429: Rate limit exceeded
- 500: Server error

**Database Table:**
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

---

## Environment Variables

### Local Development (.env)
```bash
# Supabase
PUBLIC_SUPABASE_URL=https://[project].supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Resend
RESEND_API_KEY=re_...
FROM_EMAIL=noreply@example.com
CONTACT_EMAIL=contact@example.com

# Upstash
UPSTASH_REDIS_REST_URL=https://....upstash.io
UPSTASH_REDIS_REST_TOKEN=AX...

# Analytics
PUBLIC_GTM_ID=GTM-XXXXXXX

# App
PUBLIC_APP_URL=http://localhost:5173
LEAD_MAGNET_URL=/downloads/50-prompt-templates.pdf
```

**Security:**
- NEVER commit .env (in .gitignore)
- Use .env.example as template (safe to commit)
- Set production vars in Vercel dashboard

---

### Production (Vercel Environment Variables)
Same variables as .env but with production values:
- PUBLIC_APP_URL → https://[domain].vercel.app
- LEAD_MAGNET_URL → https://[domain].vercel.app/downloads/50-prompt-templates.pdf

**Set via:** Vercel Dashboard → Project → Settings → Environment Variables

---

## Testing Strategy

### Manual Testing Checkpoints
**After Every 2 Components (CHECKPOINT 3):**
```bash
npm run dev &
sleep 3
curl -I http://localhost:5173  # Must return 200
pkill -f "vite dev"
```

**Before Every Commit (CHECKPOINT 4):**
```bash
npm run check   # TypeScript
npm run build   # Production build
npm run lint    # Prettier + ESLint
```

**Before Deploy (CHECKPOINT 5):**
```bash
npm run build
npm run preview
# Visual test: http://localhost:4173
# Test forms with real data
# Check DevTools console (0 errors)
```

---

### Automated Testing (Phase 7 - Optional for MVP)
**Unit Tests (Vitest):**
- Test data loaders (src/lib/data/index.ts)
- Test utility functions (cn())
- Test API route validation (Zod schemas)

**E2E Tests (Playwright):**
- Test signup flow (submit form, verify success message)
- Test contact flow (submit form, verify success message)
- Test responsive layout (mobile, tablet, desktop)

**Run:**
```bash
npm test         # Unit tests
npm run test:e2e # E2E tests
```

---

## Lighthouse Target Scores

**Performance:** ≥85
- Optimize images (WebP, lazy loading)
- Minimize bundle size (tree-shaking)
- Use font-display: swap

**Accessibility:** ≥90
- Semantic HTML (nav, main, footer)
- ARIA labels on form inputs
- Keyboard navigation support
- Color contrast ≥4.5:1

**Best Practices:** ≥90
- HTTPS only (Vercel auto)
- No console.logs in production
- Proper error handling

**SEO:** ≥90
- Meta tags (title, description)
- Structured data (JSON-LD for Person schema)
- OG tags (image, title, description)

**Run Audit:**
```bash
npm run build
npm run preview
# Chrome DevTools → Lighthouse → Run audit
```

---

## Known Issues & Workarounds

### Issue 1: npm Vulnerabilities (cookie, esbuild)
**Status:** 2 moderate vulnerabilities
**Impact:** Development dependencies only (low risk)
**Fix:** Run `npm audit fix` or `npm update cookie esbuild` after Phase 1 complete
**Rollback:** If build breaks, `git checkout HEAD -- package-lock.json && npm install`

---

### Issue 2: Prettier Format Failures (25 files)
**Status:** Markdown files not formatted
**Impact:** CI/CD lint gate fails
**Fix:** Run `npm run format` before first commit
**Note:** CLAUDE.md, AUDIT-REPORT.md intentionally verbose (okay to ignore)

---

### Issue 3: No Tests Yet
**Status:** 0% coverage
**Impact:** Can't catch regressions
**Fix:** Add tests in Phase 7 (optional for MVP)
**Mitigation:** Manual testing at checkpoints sufficient for MVP

---

## Success Criteria Summary

### Build Validation
- ✅ `npm run check`: 0 errors
- ✅ `npm run build`: SUCCESS
- ✅ `npm run lint`: PASS

### Localhost Validation
- ✅ HTTP 200 (not 500)
- ✅ All 9 components visible
- ✅ Forms validate correctly
- ✅ DevTools console: 0 errors

### Production Validation
- ✅ Vercel deploy: SUCCESS
- ✅ Matches localhost exactly
- ✅ Forms submit successfully
- ✅ Emails delivered via Resend
- ✅ Database rows created in Supabase

### Content Validation
- ✅ All text from brand-profile.md (verbatim)
- ✅ Voice/tone consistent
- ✅ No placeholder copy

### Performance Validation
- ✅ Lighthouse Performance ≥85
- ✅ Lighthouse Accessibility ≥90
- ✅ Bundle size <250 kB

---

## Next Actions (Start Implementation)

1. **Create portfolio-revamp-tasks.md** (granular checklist)
2. **Begin Phase 1:** Create src/lib/data/ directory
3. **Extract content** from brand-profile.md into JSON files
4. **Define TypeScript types** for data structures
5. **Validate data imports** in +page.svelte

**Estimated Start:** After tasks.md created
**First Milestone:** Phase 1 complete (2 hours)
