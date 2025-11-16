# /init-architect

**Purpose:** Deep architecture audit & production readiness assessment for Claude Code sessions.

**When to use:**
- Starting work in a new codebase
- After major refactors
- Before production deployment
- Onboarding new team members
- Post-context compaction (to rebuild mental model)

**Output:** Comprehensive audit report (AUDIT-REPORT.md) with:
- Production readiness score
- Critical blockers
- Security analysis
- Prioritized recommendations
- Time-to-production estimate

---

## Phase 1: Evidence Collection (Always Run First)

**Goal:** Gather hard evidence about project state. Never assume working state.

### 1.1 Verify Build Environment
```bash
# Check dependencies installed
ls -la node_modules 2>&1 | head -5

# Verify package manager lockfile
ls -la package-lock.json pnpm-lock.yaml bun.lockb 2>&1

# Check Node version
node --version 2>&1
```

**Analysis:**
- Missing node_modules = BLOCKER
- Mismatched Node version = potential build failures
- No lockfile = dependency drift risk

---

### 1.2 Run Quality Gates
```bash
# TypeScript check (if tsconfig.json exists)
npm run check 2>&1 || echo "FAILED: TypeScript check"

# Production build test
npm run build 2>&1 || echo "FAILED: Build"

# Lint check
npm run lint 2>&1 || echo "FAILED: Lint"

# Unit tests
npm test 2>&1 || echo "FAILED: Tests"
```

**Capture:**
- Exit codes (0 = pass, non-zero = fail)
- Error messages
- Build output size
- Test coverage percentage

---

### 1.3 Search for Anti-Patterns
```bash
# Console logs in production code
rg "console\.(log|error|warn|info)" src/ --glob "!**/*.test.*" --glob "!**/*.spec.*"

# Hardcoded secrets patterns
rg "(api_key|apiKey|secret|password|token).*=.*['\"][^'\"]{20,}" src/

# TypeScript any usage
rg ": any\b|as any\b" src/ --type ts

# TODO/FIXME comments
rg "TODO|FIXME|HACK|XXX" src/ --count

# Large files (>800 lines)
find src -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.svelte" \) -exec wc -l {} + | awk '$1 > 800 {print $2, $1}'
```

**Scoring:**
- console.log in src/ = -5 points per file
- Hardcoded secrets = CRITICAL BLOCKER
- Excessive `any` types = -10 points
- Files >800 lines = architectural smell

---

## Phase 2: Architecture Analysis

### 2.1 Read Core Project Docs
**Priority order:**
1. `ARCHITECTURE.md` or `DESIGN.md` (if exists)
2. `README.md`
3. `package.json` (dependencies, scripts)
4. `tsconfig.json` or `jsconfig.json`
5. Framework config (`svelte.config.js`, `next.config.js`, `vite.config.ts`)
6. `CLAUDE.md` or `.cursorrules` (existing AI context)

**Extract:**
- Stated architecture patterns
- Performance targets
- Security requirements
- Deployment strategy
- Known issues/TODOs

---

### 2.2 Infer Project Type & Framework
```javascript
// Decision tree based on package.json dependencies
if (dependencies['next']) → Next.js app
if (dependencies['@sveltejs/kit']) → SvelteKit app
if (dependencies['vite'] && dependencies['react']) → Vite + React
if (dependencies['express']) → Node.js API
if (dependencies['@nestjs/core']) → NestJS API
```

**Framework-Specific Checks:**
- **SvelteKit:** Check for `+page.svelte`, `+server.ts` patterns
- **Next.js:** Check for `app/` vs `pages/` directory (App Router vs Pages Router)
- **Vite:** Check for `vite.config.ts` optimizations
- **Express:** Check for middleware order, error handling

---

### 2.3 Map Data Flow Architecture
**Identify:**
1. **Data sources:** API routes, database files, JSON data files
2. **State management:** Zustand, Redux, Svelte stores, React Context
3. **Validation layer:** Zod, Yup, Joi schemas
4. **API clients:** Fetch wrappers, Axios instances, tRPC

**Pattern Detection:**
- Repository pattern?
- Service layer separation?
- Direct DB calls in components? (anti-pattern)
- Input validation on API routes? (required)

---

### 2.4 Component Architecture Review
**Scan component files:**
```bash
# Find all components
find src -name "*.svelte" -o -name "*.tsx" -o -name "*.jsx"

# Check for proper TypeScript usage
rg "props\s*:\s*any" src/
rg "interface.*Props" src/ --count

# Accessibility audit
rg "aria-label|aria-describedby|role=" src/ --count
rg "<button\s" src/ --count  # Compare to aria buttons
```

**Quality Indicators:**
- Props properly typed?
- ARIA labels present?
- Separation of concerns (logic vs presentation)?
- Excessive component size (>300 lines)?

---

## Phase 3: Security & Production Readiness

### 3.1 Security Checklist
**API Routes:**
- [ ] Input validation (Zod/Yup)?
- [ ] Rate limiting implemented?
- [ ] CORS configured?
- [ ] Authentication/authorization?
- [ ] SQL injection prevention?
- [ ] XSS prevention?
- [ ] CSRF protection?
- [ ] Error messages don't leak internals?

**Environment Variables:**
- [ ] `.env.example` exists and complete?
- [ ] No secrets in code?
- [ ] All `process.env.*` documented?

**Dependencies:**
- [ ] `npm audit` shows 0 critical/high vulnerabilities?
- [ ] Outdated packages? (`npm outdated`)

---

### 3.2 Testing Coverage Analysis
**Unit Tests:**
```bash
# Count test files vs source files
find src -name "*.test.*" -o -name "*.spec.*" | wc -l
find src -name "*.ts" -o -name "*.tsx" -o -name "*.svelte" | wc -l

# Run coverage report (if configured)
npm run test:coverage 2>&1 || echo "No coverage configured"
```

**E2E Tests:**
```bash
# Check for Playwright/Cypress
ls -la playwright.config.* cypress.config.* 2>&1

# Count E2E test files
find tests e2e cypress -name "*.spec.*" 2>/dev/null | wc -l
```

**Quality Thresholds:**
- <30% coverage = RED
- 30-60% coverage = YELLOW
- >60% coverage = GREEN

---

### 3.3 Performance Audit
**Bundle Analysis:**
```bash
# Check for bundle analyzer
rg "bundle-analyzer|webpack-bundle-analyzer" package.json

# Estimate bundle size from build output
npm run build 2>&1 | rg "size|kB|MB"
```

**Image Optimization:**
```bash
# Find unoptimized images
find static public -name "*.jpg" -o -name "*.png" | head -20

# Check for next/image or Svelte image optimization
rg "next/image|@sveltejs/enhanced-img" src/
```

**Third-Party Scripts:**
```bash
# External script dependencies
rg "https?://.*\.(js|css)" src/
rg "gtag|analytics|googletagmanager" src/
```

---

## Phase 4: Gap Analysis & Scoring

### 4.1 Production Readiness Score (0-100)

**Baseline:** 50 points

**Additions (+points):**
- ✅ All quality gates pass: +20
- ✅ Test coverage >60%: +10
- ✅ TypeScript strict mode: +5
- ✅ Security checklist 100%: +10
- ✅ Performance targets met: +5

**Deductions (-points):**
- ❌ Build fails: -50 (BLOCKER)
- ❌ TypeScript errors: -20
- ❌ console.log in src/: -5 per file
- ❌ No input validation: -15
- ❌ No rate limiting: -10
- ❌ Hardcoded secrets: -100 (BLOCKER)
- ❌ Critical npm vulnerabilities: -25
- ❌ Missing tests: -10
- ❌ TypeScript `any` abuse (>10): -10

**Thresholds:**
- **90-100:** Production ready, minor polish needed
- **70-89:** Good, needs targeted improvements
- **50-69:** Functional, significant gaps
- **30-49:** Not production ready, major work needed
- **<30:** Critical blockers, not deployable

---

### 4.2 Time-to-Production Estimate

**Formula:**
```
Total Hours = Blocker Hours + High Priority Hours + Medium Priority Hours
```

**Blocker Categories:**
- Missing dependencies: 5 min
- Build failures: 1-4 hours (depends on errors)
- Hardcoded secrets: 1 hour
- Critical security gaps: 2-4 hours

**High Priority:**
- Backend integration (mock → real): 3-5 hours
- Rate limiting: 1 hour
- Input validation: 2 hours
- Remove console.logs: 30 min

**Medium Priority:**
- Update tests: 2-4 hours
- Add missing tests: 4-8 hours
- Asset optimization: 1-2 hours
- Documentation: 1-2 hours

---

## Phase 5: Report Generation

### 5.1 Audit Report Structure

```markdown
# Architecture Audit Report
**Project:** [name]
**Date:** [ISO date]
**Auditor:** Claude-Architect
**Status:** [Production Ready | Pre-Production | Development]

---

## Executive Summary
[3-5 sentence overview]

**Readiness Score: X/100**
- ✅ Strong: [strengths]
- ⚠️ Needs Work: [gaps]
- ❌ Blockers: [critical issues]

---

## Critical Findings
[BLOCKER issues only - max 5]

---

## Architecture Analysis
### Strengths (with code evidence)
### Weaknesses (with code evidence)

---

## Security Checklist
[Table with ✅/❌/⚠️ status]

---

## Production Readiness Checklist
[Phases from ARCHITECTURE.md or inferred]

---

## Recommendations (Priority Order)
### 🚨 IMMEDIATE (blockers)
### 🔥 HIGH PRIORITY (this week)
### ⚠️ MEDIUM PRIORITY (next week)
### 📋 LOW PRIORITY (future)

---

## Time-to-Production Estimate
[Breakdown by phase]

---

## Conclusion
[Summary + recommended path forward]
```

---

### 5.2 Additional Artifacts

**Create alongside AUDIT-REPORT.md:**

1. **QUICKSTART.md** (if missing)
   - One-command setup
   - Common dev tasks
   - Troubleshooting

2. **SECURITY.md** (if security gaps found)
   - Vulnerability details
   - Remediation steps
   - Security contact

3. **TODO.md** (prioritized action items)
   - Generated from audit findings
   - Grouped by priority
   - Estimated hours per task

---

## Phase 6: Integration with Existing Systems

### 6.1 Update Global Claude Config

**Append to `.claude/CLAUDE.md`:**
```markdown
## Last Architecture Audit
**Date:** [date]
**Score:** X/100
**Status:** [status]
**Blockers:** [count]
**Report:** See AUDIT-REPORT.md
```

---

### 6.2 Trigger Hooks (if configured)

**Post-audit actions:**
- If `stop-event-build.ts` hook exists → Run build
- If `meta-observer` exists → Log audit metrics
- If `quality-gates.ts` exists → Validate score ≥70

---

### 6.3 Create Dev Docs (if warranted)

**If audit reveals >10 hours work:**
- Prompt user: "This audit found 14 hours of work. Create dev docs? (y/n)"
- If yes → Run `/create-dev-docs` with audit findings as plan

---

## Configuration Options

**`.claude/config/init-architect.json`:**
```json
{
  "mode": "thorough",  // "quick" | "thorough" | "deep"
  "skipBuild": false,  // Skip build step (faster, less accurate)
  "includePerformance": true,
  "includeSecurity": true,
  "minProductionScore": 70,
  "generateTodos": true,
  "autoCreateDevDocs": false,
  "customChecks": [
    {
      "name": "Check for deprecated React patterns",
      "pattern": "componentWillMount|componentWillReceiveProps",
      "severity": "medium"
    }
  ]
}
```

---

## Example Output Comparison

### Stock /init Output:
```
This is a SvelteKit project.

Commands:
- npm run dev - Start dev server
- npm run build - Build for production

Structure:
- src/routes - Pages
- src/lib - Shared code

Use SvelteKit conventions.
```

### Claude-Architect /init-architect Output:
```
🔍 Running architecture audit...

✅ Phase 1: Evidence Collection (2/4 checks passed)
   ❌ BLOCKER: node_modules not installed
   ✅ TypeScript strict mode enabled
   ❌ Build failed (missing dependencies)
   ✅ Lint passed

🏗️ Phase 2: Architecture Analysis
   Framework: SvelteKit 2 + Svelte 5
   Pattern: Data-driven architecture (incomplete)
   Components: 11 files, 0 TypeScript errors
   API Routes: 2 endpoints (mock implementations)

🔐 Phase 3: Security Review
   Security Score: 5/11 ⚠️
   - ✅ Input validation (Zod)
   - ❌ No rate limiting (HIGH RISK)
   - ❌ Console logs in production
   - ⚠️ Environment vars documented but not set

📊 Production Readiness Score: 60/100

⏱️ Estimated Time to Production: 14 hours
   - Immediate: 10 min (install deps)
   - High Priority: 5 hours (backend, security)
   - Medium Priority: 7 hours (testing, assets)
   - Low Priority: 2 hours (polish)

📄 Full report: AUDIT-REPORT.md

🚨 Top 3 Actions:
1. Run `npm install`
2. Remove all console.logs from src/
3. Integrate Supabase + Resend + Upstash

Run `/create-dev-docs` to plan implementation?
```

---

## Usage Examples

### Quick Audit (3 minutes)
```bash
/init-architect --mode quick
```
- Skips build
- Surface-level checks only
- Best for initial orientation

---

### Thorough Audit (5-10 minutes)
```bash
/init-architect
```
- Runs build + tests
- Full security scan
- Default mode

---

### Deep Audit (15-30 minutes)
```bash
/init-architect --mode deep
```
- Lighthouse performance audit
- Dependency vulnerability scan
- Bundle size analysis
- Image optimization check
- Accessibility audit

---

### Custom Checks
```bash
/init-architect --custom-check "deprecated-react:componentWillMount"
```

---

## Integration with Meta-Orchestration Plugin

**Automatic Triggers:**

1. **First message in new repo** → Auto-run `/init-architect --mode quick`
2. **After major refactor** → Suggest re-running audit
3. **Before `/create-dev-docs`** → Run audit first, use findings as context
4. **Pre-deployment** → Enforce score ≥70

**Hook Integration:**
```typescript
// .claude/hooks/user-prompt-submit.ts
if (isNewRepo() && !hasAuditReport()) {
  injectPrompt(`
    Before proceeding, run architectural audit:
    /init-architect
  `);
}
```

---

## Comparison Matrix

| Feature | Stock /init | /init-architect |
|---------|-------------|-----------------|
| **Execution time** | 10 seconds | 3-30 minutes |
| **Evidence-based** | No | Yes (runs build, tests) |
| **Scoring** | No | 0-100 production readiness |
| **Security review** | No | 11-point checklist |
| **Actionable output** | Generic | Prioritized tasks with time estimates |
| **Blocker detection** | No | Yes (missing deps, build fails, secrets) |
| **Integration** | Standalone | Hooks, dev-docs, meta-observer |
| **Custom checks** | No | Configurable via JSON |
| **Report artifacts** | Inline text | AUDIT-REPORT.md, TODO.md, SECURITY.md |

---

## Success Criteria

**After running `/init-architect`, Claude should be able to:**

1. **Answer confidently:**
   - "Is this production-ready?" → "No, 60/100 score, 5 blockers"
   - "How much work to deploy?" → "14 hours, prioritized breakdown in report"
   - "Biggest risks?" → "No rate limiting, console logs, mock APIs"

2. **Avoid common mistakes:**
   - ❌ Don't assume build works → ✅ Verify with evidence
   - ❌ Don't suggest "add tests" generically → ✅ Identify specific missing coverage
   - ❌ Don't ignore security → ✅ Run security checklist

3. **Provide strategic guidance:**
   - Prioritized action items (Immediate → High → Medium → Low)
   - Time estimates per task
   - Dependency order (e.g., "Install deps before running build")

---

## Future Enhancements

**v2 Features:**
- **Lighthouse integration** - Automated performance scoring
- **Bundle analyzer** - Visual bundle size report
- **Dependency graph** - Visualize import relationships
- **Architecture diagram generation** - Auto-generate Mermaid diagrams
- **Compliance checks** - GDPR, WCAG, SOC2 requirements
- **Cost estimation** - Vercel/AWS deployment cost projections
- **Competitor comparison** - "This Next.js app vs similar codebases"

---

**End of /init-architect Specification**
