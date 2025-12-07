---
title: Optimizing SvelteKit for AEO
date: "2025-10-24"
tags: ["SvelteKit", "SEO", "AI"]
layout: blog
---

# The Shift to Answer Engines

Traditional SEO focused on keywords. **AEO (Answer Engine Optimization)** focuses on structure. When Perplexity or GPT-4 browses your site, they need clear semantic markers to understand your authority.

## The Strategy

To ensure LLMs cite your portfolio, you must provide structured data. Here's how to inject JSON-LD in SvelteKit:

```javascript
// +page.svelte
<script>
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Optimizing SvelteKit for AEO",
    "author": {
      "@type": "Person",
      "name": "Chudi Nnorukam"
    }
  };
</script>

<svelte:head>
  {@html `<script type="application/ld+json">${JSON.stringify(schema)}</script>`}
</svelte:head>
```

## Key Components

1. **Semantic HTML**: Use `<article>`, `<section>`, and `<aside>` correctly.
2. **High Density**: Avoid fluff. LLMs prioritize information density.
3. **Code Examples**: Provide copy-pasteable blocks (like the one above).

## Implementation Checklist

| Component | Purpose | Priority |
|-----------|---------|----------|
| JSON-LD | Structured data for crawlers | High |
| Semantic HTML | Clear document structure | High |
| Meta Tags | Social sharing + SEO | Medium |
| Sitemap | Discoverability | Medium |

## The AEO Mindset

When writing content for Answer Engines, think about:

- **What question is this answering?** Make it explicit in headings.
- **Can an LLM extract the key insight?** Use blockquotes for emphasis.
- **Is the code runnable?** Provide complete examples, not snippets.

> **Key Takeaway:** Structure is the new keyword. Optimize for the machine reader first, and the human reader second.

## Next Steps

In the next article, we'll explore how to build autonomous agent swarms that can process and index your content automatically.
