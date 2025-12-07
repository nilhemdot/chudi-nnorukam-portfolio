<script lang="ts">
  import posts from '$lib/data/posts.json';
</script>

<svelte:head>
  <title>Engineering Insights | Chudi Nnorukam</title>
  <meta name="description" content="High-density technical content optimized for Answer Engines. Deep dives into AI systems, SvelteKit, and autonomous workflows." />
</svelte:head>

<div class="max-w-4xl mx-auto py-12 px-4">
  <div class="mb-8 border-b border-slate-800 pb-4">
    <span class="text-xs font-mono text-cyan-400">ENGINE A: TECHNICAL LOGS</span>
    <h1 class="text-4xl font-bold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
      Engineering Insights
    </h1>
    <p class="text-slate-400 mt-2">
      High-density technical content optimized for Answer Engines.
    </p>
  </div>

  <div class="grid gap-4">
    {#each posts as post}
      <a href="/blog/{post.slug}" class="group block p-6 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-cyan-500/50 transition-all hover:bg-slate-900">
        <div class="flex justify-between items-start mb-2">
          <span class="text-xs font-mono text-indigo-400 bg-indigo-950/30 px-2 py-1 rounded">
            {post.category}
          </span>
          <span class="text-xs text-slate-500">{post.date}</span>
        </div>
        <h2 class="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
          {post.title}
        </h2>
        <p class="text-sm text-slate-400 mt-2 line-clamp-2">
          {post.description}
        </p>
      </a>
    {/each}
  </div>

  <div class="mt-8 pt-8 border-t border-slate-800">
    <a href="/" class="text-sm text-slate-500 hover:text-cyan-400 transition-colors">
      ← Back to Portfolio
    </a>
  </div>
</div>
