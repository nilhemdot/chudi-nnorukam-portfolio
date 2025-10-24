# Tier 3 Detailed Labs v7 (Claude Code Standard)
Built for: **“50 Agent-Ready Prompt & Workflow Templates – Solopreneur Edition”**
Aligned with Chudi Nnorukam’s brand voice — grounded, systems-minded, and human-aware.

---

## 📁 Directory Layout (Claude-Ready)
```
root/
 ├─ claude/
 │    ├─ CLAUDE.md
 │    └─ SKILLS.md
 ├─ src/
 │    ├─ routes/
 │    ├─ components/
 │    ├─ lib/
 │    └─ api/
 ├─ content/
 ├─ styles/
 ├─ tests/
 ├─ static/
 └─ README.md
```

---

## claude/CLAUDE.md
```markdown
# CLAUDE.md

## Project Context
**Product:** “50 Agent-Ready Prompt & Workflow Templates – Solopreneur Edition”  
**Goal:** High-converting TOFU landing + lead capture for the free digital pack.  
**Voice:** grounded, slightly ironic, human-aware  
**Audience:** solo founders, creators, and coaches overwhelmed by manual content loops.  
**Mission:** show value quickly → deliver free pack → move into email nurture.  
**Stack:** SvelteKit 5 + TypeScript + Tailwind CSS + shadcn/ui | Vitest + Playwright | Vercel.  
**MCP Server:** `mcp-svelte-docs` (Svelte 5 API helper).  
**Command Install:**  
```bash
npx -y mcp-svelte-docs
```
Add to config:  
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

---

## Lab Dependencies Graph
```
Lab 1 → Lab 2 → Lab 3 → Lab 4 → Lab 5 → Lab 6 → Lab 7
              ↘──────────────↗
```

---

## Labs

### 🧩 Lab 1 – Environment & Svelte Setup
**Objective:** clean baseline + MCP server ready.  
**Dependencies:** none  
**Tasks:**  
1. Initialize SvelteKit project.  
2. Install Tailwind, shadcn/ui, Vitest, Playwright.  
3. Configure CI (GitHub Actions).  
4. Install `mcp-svelte-docs` and verify tool call `mcp-svelte-docs:status`.  
5. Create `/styles/theme.json` (color + font tokens).  
**Success Criteria:** project builds; MCP tool responds; CI green.  
**Outputs:** base repo + active MCP server.

---

### 🧩 Lab 2 – Hero & Lead Hook
**Objective:** show clarity + proof over promise.  
**Depends on:** Lab 1  
**Tasks:**  
1. Create `/components/Hero.svelte`.  
2. Headline: “Stop prompting from scratch.”  
3. Sub-headline: “Grab 50 ready-to-run templates built for solopreneurs.”  
4. CTA → email capture section.  
5. Pull Tailwind spacing via `svelte_definition("theme", "quick")`.  
**Success Criteria:** above-fold CTA visible mobile + desktop; contrast AA; load < 2 s.  
**Outputs:** Hero section wired to form anchor.

---

### 🧩 Lab 3 – Social Proof & Trust
**Objective:** prove credibility without hype.  
**Depends on:** Lab 2  
**Tasks:**  
1. Build `/components/SocialProof.svelte`.  
2. Carousel of 3 creator testimonials + logos (“Used in Repurpose AI / FeeCalc”).  
3. Reference `svelte_definition("carousel","quick")`.  
4. Lazy-load avatars < 100 KB.  
**Success Criteria:** keyboard accessible; a11y ≥ 90.  
**Outputs:** SocialProof component + unit test.

---

### 🧩 Lab 4 – Benefits & Feature Story
**Objective:** show *systems thinking* benefit—“One workflow solves one thing well.”  
**Depends on:** Labs 2–3  
**Tasks:**  
1. Create `/components/Benefits.svelte`.  
2. 3 benefit cards + 1 deep-dive section (“Automate once, reuse forever”).  
3. Animate on scroll using `svelte_definition("animate","quick")`.  
4. Import copy from `/content/copy.json.benefits`.  
**Success Criteria:** Lighthouse perf ≥ 85; semantic markup.  
**Outputs:** Benefits component + snapshot test.

---

### 🧩 Lab 5 – Offer & Email Capture
**Objective:** capture email + deliver lead magnet securely.  
**Depends on:** Lab 4  
**Tasks:**  
1. Build `/components/Offer.svelte`.  
2. Form → API endpoint `/src/routes/api/signup.ts`.  
3. API Contract:  
   ```http
   POST /api/signup  
   body { email:string } → 200 { success:boolean }
   ```  
4. Integrate Brevo or Resend API for email delivery.  
5. Track `form_submit` event (GTM / Posthog).  
**Success Criteria:** validated form; auto email sent; analytics fires once.  
**Outputs:** Offer component + endpoint + Playwright E2E.

---

### 🧩 Lab 6 – SEO & Analytics
**Objective:** make findable + measurable.  
**Depends on:** Lab 5  
**Tasks:**  
1. Add meta tags, OG/Twitter cards.  
2. Generate `/static/sitemap.xml`, `robots.txt`.  
3. Add JSON-LD schema for digital download.  
4. Confirm `mcp-svelte-docs` used for meta binding syntax.  
**Success Criteria:** SEO ≥ 90; scripts fire once; OG preview valid.  
**Outputs:** SEO files + verified analytics.

---

### 🧩 Lab 7 – Deployment & Quality Gate
**Objective:** push live + audit quality.  
**Depends on:** Lab 6  
**Tasks:**  
1. Run `npm run build` → analyze bundle size.  
2. Deploy to Vercel (production + preview).  
3. Execute Vitest + Playwright + Lighthouse tests.  
4. Export `/tests/report.md`.  
**Success Criteria:** FCP < 1.8 s; 0 console errors; CI badge green.  
**Outputs:** Live URL + report.

---

## 🏁 Final Deliverable After Lab 7
### Functional Outcome
- Fully deployed SvelteKit landing page for the free prompt pack.  
- Journey: Hero → Proof → Benefits → Email Capture → Success.  
- Accessible, fast, SEO ready, analytics enabled.  

### Technical Outcome
| Category | Result |
|-----------|---------|
| Framework | SvelteKit + Svelte 5 + TypeScript + Tailwind + shadcn/ui |
| Code Quality | ESLint/Prettier clean; tests pass |
| Data Layer | `/content/copy.json`, `/styles/theme.json` |
| API Layer | `/api/signup.ts` validated with Zod |
| Analytics | GTM + Posthog tracking |
| Performance | FCP < 1.8 s; LCP < 2.5 s |
| Accessibility | WCAG AA; ARIA labels |
| SEO / Meta | Tags, cards, sitemap |
| Deployment | Vercel CI/CD green |
| Reporting | `/tests/report.md` summary |

### Deliverables Snapshot
```
src/
 ├─ routes/+page.svelte
 ├─ components/{Hero,SocialProof,Benefits,Offer}.svelte
 ├─ routes/api/signup.ts
content/{copy.json,testimonials.json}
styles/theme.json
tests/{smoke.spec.ts,report.md}
claude/{CLAUDE.md,SKILLS.md}
```

### Business Outcome
- Leads captured organically from content posts.  
- Free pack autodelivered; nurture emails fire in sequence.  
- Ready for A/B testing and replication across future funnels.
```

---

## claude/SKILLS.md
```markdown
# SKILLS.md

## Core Skills
- SvelteKit + Svelte 5 + TypeScript + Tailwind + shadcn/ui  
- Zod validation & REST endpoints  
- Email integration (Brevo/Resend API)  
- Accessibility & SEO best practices  
- Analytics (GTM, Posthog)  
- Vitest + Playwright testing  
- Performance optimization (Lighthouse targets)  
- MCP server usage (`mcp-svelte-docs`)  

## Coding Guidelines
- TypeScript strict.  
- Semantic HTML, ARIA roles.  
- File size ≤ 200 lines for Haiku runs.  
- Use Zod for all API inputs.  
- No PII logs / no secrets in repo.  

## MCP Server Use
1. Install `npx -y mcp-svelte-docs`.  
2. Add to MCP config as shown in CLAUDE.md.  
3. Call `svelte_definition("identifier","quick")` during generation to fetch API syntax or usage.  
4. Use for animations, events, meta, and binding patterns.

## Safety / Optimization
- Sanitize inputs; validate requests.  
- FCP < 1.8 s; Perf ≥ 85; A11y ≥ 90; SEO ≥ 90.  
- Bundle (gzip) ≤ 250 KB.  
- Images < 100 KB; lazy-load non-critical.  

## Collaboration
- Sonnet → run all labs sequentially.  
- Haiku → run per lab.  
- Tag commits (`lab-x-done`).  
- Verify MCP server alive before generation.
```
