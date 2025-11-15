# Backend Integration Context

**Created**: 2025-11-14

---

## Key Files

Files that will be modified or created during implementation:

**New Server Utilities:**
- `src/lib/server/supabase.ts` - Purpose: Supabase client with service role, typed query helpers
- `src/lib/server/ratelimit.ts` - Purpose: Upstash Redis rate limiting for signup/contact forms
- `src/lib/server/email.ts` - Purpose: Resend email service (welcome, contact notifications)
- `src/lib/server/get-client-ip.ts` - Purpose: Extract client IP from request headers for rate limiting
- `src/app.d.ts` - Purpose: TypeScript declarations (Window.dataLayer interface)

**Existing API Routes (Modify):**
- `src/routes/api/signup/+server.ts` - Purpose: Email signup endpoint, currently mocked
- `src/routes/api/contact/+server.ts` - Purpose: Contact form endpoint, currently mocked

**Components (Clean Up):**
- `src/lib/components/Analytics.svelte` - Purpose: GTM integration, remove console.logs + fix `any` types
- `src/lib/components/Offer.svelte` - Purpose: Email signup form, remove console.logs
- `src/lib/components/Contact.svelte` - Purpose: Contact form, remove console.logs

**New Data Files:**
- `src/lib/data/site-config.json` - Purpose: Global site metadata (name, tagline, social links, lead magnet)
- `src/lib/data/projects.json` - Purpose: Featured projects from brand-profile.md
- `src/lib/data/experience.json` - Purpose: Work history + education timeline
- `src/lib/data/skills.json` - Purpose: Technical skills & expertise areas
- `src/lib/data/social-links.json` - Purpose: Single source of truth for social media links

**Components (Update to Use Data):**
- `src/lib/components/Hero.svelte` - Purpose: Use site-config for tagline
- `src/lib/components/About.svelte` - Purpose: Use social-links
- `src/lib/components/Experience.svelte` - Purpose: Use experience.json
- `src/lib/components/SocialProof.svelte` - Purpose: Use projects.json (featured: true)
- `src/lib/components/Footer.svelte` - Purpose: Use social-links

**Configuration:**
- `.env.local` (create, never commit) - Purpose: Local development environment variables
- `.env.example` (update) - Purpose: Document all required environment variables
- `package.json` (modify) - Purpose: Add @supabase/supabase-js, resend, @upstash/redis

---

## Important Decisions

**Decision**: Use Supabase for database
**Rationale**: PostgreSQL-based, generous free tier (500MB), built-in RLS, excellent TypeScript support, matches ARCHITECTURE.md spec
**Date**: 2025-11-14
**Reference**: ARCHITECTURE.md lines 34-37, 89-170

**Decision**: Use Resend for email service
**Rationale**: Modern developer-friendly API, React Email support (future), better deliverability than SendGrid, recommended in ARCHITECTURE.md
**Date**: 2025-11-14
**Reference**: ARCHITECTURE.md lines 38-41

**Decision**: Use Upstash Redis for rate limiting
**Rationale**: Serverless-native (no connection pooling issues), pay-per-request pricing, perfect for Vercel Edge, recommended in ARCHITECTURE.md
**Date**: 2025-11-14
**Reference**: ARCHITECTURE.md lines 44-47, AUDIT-REPORT.md lines 254-278

**Decision**: IP-based rate limiting (no auth required)
**Rationale**: Public forms, no user accounts, IP + honeypot sufficient for MVP, can add email-based limits later
**Date**: 2025-11-14

**Decision**: Service layer pattern (API → Service → Database)
**Rationale**: Separation of concerns, easier testing, business logic isolated from HTTP layer, industry best practice
**Date**: 2025-11-14
**Reference**: ARCHITECTURE.md lines 325-362

**Decision**: Plain text emails for MVP (HTML later)
**Rationale**: Faster implementation (2h vs 4h), better deliverability, can upgrade to React Email in Phase 5+ per ARCHITECTURE.md
**Date**: 2025-11-14

**Decision**: Environment-gated console.logs (dev only)
**Rationale**: Need logging for development debugging, but zero logs in production per AUDIT-REPORT.md requirement
**Date**: 2025-11-14
**Reference**: AUDIT-REPORT.md lines 52-62

**Decision**: Extract content to JSON data files
**Rationale**: Data-driven architecture pattern already started (copy.json, testimonials.json), brand-profile.md is source of truth, easier content updates
**Date**: 2025-11-14
**Reference**: ARCHITECTURE.md lines 206-321, brand-profile.md

---

## Integration Points

**Supabase Integration:**
- **Tables**: email_subscribers, contact_submissions, analytics_events (optional)
- **Authentication**: Use service role key for server-side operations (bypasses RLS)
- **Query Pattern**: `supabase.from('table').insert(data).select().single()`
- **Error Handling**: Catch PostgrestError, return generic messages to client

**Resend Integration:**
- **API Endpoint**: `https://api.resend.com/emails`
- **Authentication**: Bearer token via RESEND_API_KEY
- **Templates**: Welcome email (signup), Contact notification (to you), Contact confirmation (to user)
- **Fallback**: Log error, don't block user flow (show success but queue for retry)

**Upstash Redis Integration:**
- **Library**: `@upstash/ratelimit` (wraps Redis client)
- **Pattern**: Sliding window algorithm
- **Keys**: `ratelimit:signup:{ip}`, `ratelimit:contact:{ip}`
- **Response**: `{ success: boolean, remaining: number, reset: timestamp }`

**Google Tag Manager:**
- **Current**: Analytics.svelte loads GTM script, uses `window.dataLayer`
- **Issue**: TypeScript `any` types (lines 21, 27, 43)
- **Fix**: Create Window interface in app.d.ts with proper dataLayer typing

**Brand Voice (brand-profile.md):**
- **Voice**: Clear, grounded, slightly ironic, human-aware (lines 8-13)
- **Mission**: Empower creators, eliminate manual work, human-aligned automation (lines 14-18)
- **Projects**: Extract from lines 26-55 (claude-code-agent-training, code-quality-audit, etc.)
- **Experience**: Extract from lines 66-196 (AI Systems Architect, AI Prompt Engineer)

---

## Dependencies

**External Services (Sign Up Required):**
- Supabase account (supabase.com) - Free tier sufficient
- Resend account (resend.com) - Free tier: 100 emails/day
- Upstash account (upstash.com) - Free tier: 10K requests/day
- Vercel account (vercel.com) - Already configured

**NPM Packages (Install Required):**
- `@supabase/supabase-js` - Supabase client library
- `resend` - Resend email SDK
- `@upstash/redis` - Upstash Redis client
- `@upstash/ratelimit` - Rate limiting library (uses Upstash Redis)

**Environment Variables (11 Required):**
```bash
PUBLIC_SUPABASE_URL=https://xxx.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
RESEND_API_KEY=re_xxx...
FROM_EMAIL=noreply@chudinnorukam.com
CONTACT_EMAIL=nnorukamchudi@gmail.com
UPSTASH_REDIS_REST_URL=https://xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxx...
PUBLIC_GTM_ID=GTM-XXXXXXX
PUBLIC_APP_URL=https://chudinnorukam.com
LEAD_MAGNET_URL=https://chudinnorukam.com/downloads/50-prompt-templates.pdf
```

**DNS Configuration (Resend):**
- SPF record: `v=spf1 include:_spf.resend.com ~all`
- DKIM record: Provided by Resend dashboard
- DMARC record: `v=DMARC1; p=none; rua=mailto:dmarc@chudinnorukam.com`

**Database Schema (Supabase):**
- SQL from ARCHITECTURE.md lines 93-170 must be run
- Tables: email_subscribers, contact_submissions, analytics_events
- RLS policies enabled (service role bypasses for API routes)

---

## Current State

**What's Been Completed:**
- ✅ TypeScript strict mode enabled (0 errors)
- ✅ Zod validation on API routes (signup: lines 6-8, contact: lines 6-10)
- ✅ Component architecture clean (17 files, none >800 lines)
- ✅ Build passes (npm run check, npm run build, npm test)
- ✅ ARCHITECTURE.md comprehensive spec (798 lines)
- ✅ AUDIT-REPORT.md findings documented (936 lines)
- ✅ brand-profile.md content source of truth (578 lines)

**What's In Progress:**
- 🔄 Dev docs creation (this file)

**What's Blocked:**
- ❌ Backend integration (waiting for service setup)
- ❌ Production deployment (waiting for backend + assets)

**Known Issues:**
- Console.logs in 5 files (AUDIT-REPORT.md lines 52-62)
- TypeScript `any` in Analytics.svelte (lines 21, 27, 43)
- 13 npm vulnerabilities (3 low, 10 moderate)
- 244 files need Prettier formatting (non-blocking)

---

## Next Steps

**Immediate Actions (Start Here):**

1. **Install Dependencies**
   ```bash
   npm install @supabase/supabase-js resend @upstash/redis @upstash/ratelimit
   ```

2. **Create Supabase Project**
   - Go to supabase.com → New Project
   - Name: "prompt-pack-landing"
   - Region: US West (closest to Vercel)
   - Copy: URL, anon key, service role key

3. **Run Database Schema**
   - Copy SQL from ARCHITECTURE.md lines 94-170
   - Paste in Supabase SQL Editor
   - Execute (creates 3 tables + RLS policies)

4. **Set Up Resend**
   - Sign up at resend.com
   - Add domain: chudinnorukam.com
   - Verify: Add DNS records (SPF, DKIM)
   - Generate API key → copy

5. **Set Up Upstash Redis**
   - Sign up at upstash.com
   - Create database: "prompt-pack-rate-limit"
   - Region: US West
   - Copy: REST URL + token

**Next 5 Tasks (After Setup):**

6. Create `src/lib/server/supabase.ts` - Supabase client utility
7. Create `src/lib/server/ratelimit.ts` - Rate limiting utility
8. Create `src/lib/server/email.ts` - Email service with templates
9. Update `src/routes/api/signup/+server.ts` - Integrate all services
10. Update `src/routes/api/contact/+server.ts` - Integrate all services

---

## Testing Strategy

**Unit Tests (Create New):**
- `src/lib/server/supabase.test.ts` - Test query helpers
- `src/lib/server/email.test.ts` - Mock Resend, test template rendering
- `src/routes/api/signup/signup.test.ts` - Test validation, rate limiting, error handling
- `src/routes/api/contact/contact.test.ts` - Same as signup

**E2E Tests (Update Existing):**
- `tests/lab5-offer.spec.ts` - Update for real email flow (may need mocking)
- `tests/smoke.spec.ts` - Update for new content from data files

**Manual Testing Checklist:**
1. Submit signup form → verify email received + Supabase record
2. Submit signup form 4x rapidly → verify 4th returns 429 (rate limit)
3. Submit contact form → verify 2 emails (notification + confirmation) + record
4. Fill honeypot field → verify fake success (bot detected)
5. Test with invalid email → verify 400 error
6. Test with network down → verify graceful error message

---

## Success Criteria

**Phase 1 Complete When:**
- All NPM packages installed (verify: `ls node_modules/@supabase`)
- Supabase tables visible in dashboard with 0 rows
- Resend domain verified (green checkmark)
- Upstash Redis responds to test SET/GET
- .env.local has 11 variables set

**Phase 2 Complete When:**
- `npm run check` passes with new server utilities
- Test email sent via Resend API
- Rate limit test: 4th request within window blocked
- All TypeScript interfaces defined

**Phase 3 Complete When:**
- Signup form: email delivered + record in Supabase
- Contact form: 2 emails sent + record saved
- No console.logs in API routes (verified: `rg "console\." src/routes/api`)
- Rate limiting works end-to-end

**Phase 4 Complete When:**
- `npm run check` passes (no `any` types)
- `npm audit` → 0 critical/high vulnerabilities
- CORS headers working (verified with curl OPTIONS)
- Honeypot catches bot submissions

**Phase 5 Complete When:**
- 5 JSON data files created, valid structure
- Components render data (no hard-coded content)
- `npm run build` succeeds
- Hero tagline matches brand-profile.md line 4

---

**Last Updated**: 2025-11-14T15:50:00Z
