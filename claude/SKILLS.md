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
