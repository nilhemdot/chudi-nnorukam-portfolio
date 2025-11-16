# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Project Overview

**Personal Portfolio & Lead Generation Site** for Chudi Nnorukam (AI Systems Architect)
- **Purpose:** Showcase AI systems work, capture email leads, deliver free prompt template pack
- **Stack:** SvelteKit 2 + Svelte 5, Tailwind CSS, TypeScript (strict mode), Vercel deployment
- **Voice:** Grounded, slightly ironic, systems-minded. No hype, no fluff.

---

## Essential Commands

### Development
```bash
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Production build (must pass before deployment)
npm run preview          # Preview production build locally
```

### Quality Gates
```bash
npm run check            # TypeScript + Svelte check (MUST pass)
npm run check:watch      # Watch mode for type checking
npm run lint             # ESLint + Prettier check
npm run format           # Auto-format with Prettier
```

### Testing
```bash
npm test                 # Run Vitest unit tests
npm run test:watch       # Watch mode for unit tests
npm run test:e2e         # Run Playwright E2E tests
```

**Pre-commit requirement:** `npm run check` and `npm run build` must succeed with zero errors.

---

## Architecture

### Data-Driven Content System
All content lives in JSON files under `src/lib/data/`:
- **`copy.json`** - Benefits section copy (approach/value props)
- **`testimonials.json`** - Social proof (replace with projects data per ARCHITECTURE.md)

**Planned additions** (see ARCHITECTURE.md):
- `site-config.json` - Global site metadata
- `social-links.json` - Social media links (single source of truth)
- `experience.json` - Work & education timeline
- `projects.json` - Featured projects from brand-profile.md
- `skills.json` - Technical expertise

### Component Structure
```
src/lib/components/
├── Hero.svelte          # Main headline + CTA
├── About.svelte         # Profile + stats sidebar
├── Experience.svelte    # Timeline (work/education)
├── SocialProof.svelte   # Projects carousel (to be replaced)
├── Benefits.svelte      # Approach/value props
├── Offer.svelte         # Email signup + lead magnet
├── Contact.svelte       # Contact form
├── Footer.svelte        # Links + copyright
└── Analytics.svelte     # GTM integration
```

### API Routes
- **`/api/signup`** - Email signup handler (TODO: integrate Supabase + Resend)
- **`/api/contact`** - Contact form handler (TODO: integrate Supabase + Resend)

**Current state:** Both routes validate with Zod but only log to console. Production integration pending (see ARCHITECTURE.md Phase 3).

### Utility Functions
- **`src/lib/utils.ts`** - `cn()` function for Tailwind class merging (clsx + twMerge)

### Aliases
```javascript
$lib → src/lib
$components → src/components  // Note: components actually in src/lib/components
```

---

## Key Architecture Patterns

### 1. Server-Side Validation (Zod)
All API routes use Zod schemas for validation. Example:
```typescript
const schema = z.object({
  email: z.string().email('Valid email required'),
  name: z.string().min(1).max(100)
});

const result = schema.safeParse(body);
if (!result.success) {
  return json({ error: result.error.errors[0].message }, { status: 400 });
}
```

### 2. Component Data Flow
- Data files imported as JSON modules
- TypeScript types inferred or defined in component `<script lang="ts">`
- No prop drilling - components import data directly

### 3. Analytics Integration
`Analytics.svelte` pushes events to Google Tag Manager:
```typescript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ event: 'page_view' });
```
**Production requirement:** Remove all `console.log` statements from Analytics.svelte (see ARCHITECTURE.md Phase 4).

---

## Production Hardening Checklist

Per ARCHITECTURE.md, these items must be completed before launch:

### Code Quality
- [ ] Remove ALL `console.log` statements from components
- [ ] Fix all TypeScript `any` types (especially in Analytics.svelte)
- [ ] Add proper GTM TypeScript declarations
- [ ] All files <800 lines (enforced by quality-gates hook)

### Backend Integration
- [ ] Integrate Supabase for data persistence
- [ ] Integrate Resend for email delivery
- [ ] Add Upstash Redis rate limiting
- [ ] Remove console.log from API routes

### Assets
- [ ] Self-host dicebear avatars (remove external dependency)
- [ ] Optimize all images (WebP, lazy loading, srcset)
- [ ] Create OG images (1200x630 for Open Graph, 1200x675 for Twitter)
- [ ] Generate favicon suite

### Testing
- [ ] Update E2E tests for new content
- [ ] Add API route unit tests
- [ ] Lighthouse score ≥90 all categories

---

## Content Source of Truth

**Primary reference:** `brand-profile.md` (root directory)

This file contains:
- Brand voice guidelines
- Current projects with descriptions
- Work experience timeline
- Core values & mission
- Email funnel copy

**When updating content**, always check brand-profile.md first. Do not invent messaging.

---

## Performance Targets

- **FCP** < 1.8s
- **LCP** < 2.5s
- **Lighthouse Performance** ≥ 85
- **Lighthouse Accessibility** ≥ 90
- **Lighthouse SEO** ≥ 90
- **Bundle (gzip)** ≤ 250 KB

Track via `npm run build` output and Vercel Analytics.

---

## Deployment

**Platform:** Vercel (via `@sveltejs/adapter-vercel`)
**Runtime:** Node.js 20.x
**Branch:** `main` (auto-deploys to production)

### Environment Variables (Production)
Per `.env.example`:
- `PUBLIC_SUPABASE_URL` / `PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY` / `FROM_EMAIL` / `CONTACT_EMAIL`
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`
- `PUBLIC_GTM_ID`
- `PUBLIC_APP_URL`
- `LEAD_MAGNET_URL`

**Never commit secrets.** Set via Vercel dashboard.

---

## MCP Server Setup

This project uses `mcp-svelte-docs` for Svelte 5 documentation:

```bash
npx -y mcp-svelte-docs
```

Add to Claude Code MCP config:
```json
{
  "mcpServers": {
    "mcp-svelte-docs": {
      "command": "npx",
      "args": ["-y", "mcp-svelte-docs"]
    }
  }
}
```

**When to use:** For Svelte 5 runes ($state, $derived, $effect), SvelteKit routing, or component patterns.

---

## Common Gotchas

### 1. Svelte 5 Runes vs. Legacy Syntax
This project uses **Svelte 5**. Use runes:
- `$state()` instead of `let` for reactive state
- `$derived()` instead of `$:` reactive declarations
- `$effect()` instead of `onMount` for side effects

### 2. SvelteKit SSR
All components render server-side first. Avoid browser-only code in top-level scope. Use:
```typescript
import { browser } from '$app/environment';

if (browser) {
  // client-only code
}
```

### 3. TypeScript Strict Mode
`tsconfig.json` has `strict: true`. All variables must be typed. No implicit `any`.

### 4. Tailwind Plugin Order
`prettier-plugin-tailwindcss` is configured. Classes auto-sort on format. Don't fight it.

---

## Global Claude Code Config Integration

This repo includes `.claude/CLAUDE.md` with global quality control rules:
- **Meta-orchestration plugin** enforces architecture-first development
- **Build checker hook** runs `npm run build` after file edits
- **Skills auto-activation** loads frontend-dev-guidelines for `.svelte` files

**Important:** Global config is for Claude Code CLI orchestration. This file (CLAUDE.md) is for repository-specific guidance.

---

## Known TODOs

From ARCHITECTURE.md implementation phases:

**Phase 3: API Routes**
- Integrate Supabase client
- Integrate Resend email service
- Add Upstash rate limiting
- Remove console.log statements

**Phase 4: Component Hardening**
- Remove console.log from all components
- Fix TypeScript `any` types
- Self-host avatars
- Optimize images

**Phase 5: Assets**
- Create lead magnet PDF (50 Prompt Templates)
- Generate OG images
- Create Privacy Policy & Terms pages

**Phase 6: Testing**
- Write API route tests
- Update E2E tests for new content
- Run Lighthouse audit

See ARCHITECTURE.md for full implementation plan (13 hours estimated).

---

## Testing Notes

### Unit Tests (Vitest)
- Example: `src/lib/components/Hero.test.ts`
- Uses `@testing-library/svelte` for component testing
- Run with `npm test`

### E2E Tests (Playwright)
- Config: `playwright.config.ts`
- Run with `npm run test:e2e`
- **Must update** when content changes (currently tests placeholder copy)

---

## Brand Voice Principles

Per brand-profile.md:

1. **Clear and grounded** - Clarity over shine
2. **Slightly ironic, quietly confident** - "You don't automate nothing — you first fix something that works."
3. **Thoughtful and human-aware** - Technical doesn't mean cold
4. **Accessible to solopreneurs** - No jargon gatekeeping

**Apply to all copy, component text, and error messages.**

---

## Security Considerations

Per ARCHITECTURE.md security requirements:

1. **Rate Limiting** - 3 signups/hour, 5 contacts/day per IP
2. **Input Validation** - Zod schemas on all API routes
3. **Honeypot Fields** - Bot protection on forms
4. **XSS Prevention** - Sanitize all user input before display
5. **No PII in Logs** - Never log email addresses or personal data
6. **Secrets Management** - All keys in environment variables, never committed

---

## Reference Documents

- **`ARCHITECTURE.md`** - Full implementation plan, database schemas, API specs
- **`brand-profile.md`** - Brand voice, projects, messaging source of truth
- **`README.md`** - Quick start guide, tech stack overview
- **`.env.example`** - Environment variables template
- **`.claude/CLAUDE.md`** - Global Claude Code orchestration config

**When in doubt, read ARCHITECTURE.md.** It contains the complete production plan.
