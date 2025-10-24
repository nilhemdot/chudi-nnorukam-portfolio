# 50 Agent-Ready Prompt & Workflow Templates – Solopreneur Edition

High-converting TOFU landing page + lead capture for the free digital pack.

## Project Overview

**Goal:** Show value quickly → deliver free pack → move into email nurture.
**Voice:** Grounded, slightly ironic, human-aware
**Audience:** Solo founders, creators, and coaches overwhelmed by manual content loops.

## Tech Stack

- **Framework:** SvelteKit 5 + Svelte 5
- **Styling:** Tailwind CSS + shadcn/ui
- **Language:** TypeScript (strict mode)
- **Testing:** Vitest + Playwright
- **Deployment:** Vercel
- **MCP Server:** mcp-svelte-docs

## Project Structure

```
root/
 ├─ claude/              # AI assistant context & skills
 │    ├─ CLAUDE.md       # Project context & lab guide
 │    └─ SKILLS.md       # Coding guidelines & standards
 ├─ src/
 │    ├─ routes/         # SvelteKit routes
 │    ├─ components/     # Svelte components
 │    ├─ lib/            # Shared utilities
 │    └─ api/            # API endpoints
 ├─ content/             # Copy & content data (JSON)
 ├─ styles/              # Theme tokens & global styles
 ├─ tests/               # Test specs & reports
 └─ static/              # Static assets
```

## Development Labs

This project follows a 7-lab sequential development approach:

1. **Lab 1** – Environment & Svelte Setup
2. **Lab 2** – Hero & Lead Hook
3. **Lab 3** – Social Proof & Trust
4. **Lab 4** – Benefits & Feature Story
5. **Lab 5** – Offer & Email Capture
6. **Lab 6** – SEO & Analytics
7. **Lab 7** – Deployment & Quality Gate

See [claude/CLAUDE.md](claude/CLAUDE.md) for detailed lab instructions.

## Performance Targets

- FCP < 1.8 s
- LCP < 2.5 s
- Lighthouse Performance ≥ 85
- Lighthouse Accessibility ≥ 90
- Lighthouse SEO ≥ 90
- Bundle (gzip) ≤ 250 KB

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test

# Build for production
npm run build
```

## MCP Server Setup

```bash
npx -y mcp-svelte-docs
```

Add to your MCP config:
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

## License

All rights reserved - Chudi Nnorukam
