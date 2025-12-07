<script lang="ts">
  import type { PageData } from './$types';

  export let data: PageData;
</script>

<svelte:head>
  <title>{data.project.name} | Live Demo | Chudi Nnorukam</title>
  <meta name="description" content={data.project.description} />
</svelte:head>

<div class="max-w-3xl mx-auto py-12 px-4">
  <nav class="mb-8">
    <a href="/demos" class="text-sm text-slate-500 hover:text-indigo-400 transition-colors">
      ← Return to Engine B
    </a>
  </nav>

  <header class="mb-10 border-b border-slate-800 pb-10">
    <div class="flex items-center gap-3 mb-4">
      <span class="text-xs font-mono text-cyan-400 bg-cyan-950/30 px-2 py-1 rounded">
        {data.project.category}
      </span>
      {#if data.project.featured}
        <span class="text-xs text-indigo-400 border border-indigo-800 px-2 py-1 rounded">
          Featured Project
        </span>
      {/if}
    </div>
    <h1 class="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
      {data.project.name}
    </h1>
    <p class="text-xl text-slate-400 italic">
      {data.project.tagline}
    </p>
  </header>

  <article class="space-y-8">
    <!-- Description -->
    <section>
      <p class="text-lg text-slate-300 leading-relaxed">
        {data.project.description}
      </p>
    </section>

    <!-- Problem/Solution/Results (if available) -->
    {#if data.project.problem}
      <section class="space-y-6">
        <div class="p-6 bg-red-950/20 border border-red-900/30 rounded-lg">
          <h3 class="text-sm font-mono text-red-400 mb-2">THE PROBLEM</h3>
          <p class="text-slate-300">{data.project.problem}</p>
        </div>

        {#if data.project.solution}
          <div class="p-6 bg-cyan-950/20 border border-cyan-900/30 rounded-lg">
            <h3 class="text-sm font-mono text-cyan-400 mb-2">THE SOLUTION</h3>
            <p class="text-slate-300">{data.project.solution}</p>
          </div>
        {/if}

        {#if data.project.results}
          <div class="p-6 bg-green-950/20 border border-green-900/30 rounded-lg">
            <h3 class="text-sm font-mono text-green-400 mb-2">THE RESULTS</h3>
            <p class="text-slate-300">{data.project.results}</p>
          </div>
        {/if}
      </section>
    {/if}

    <!-- Tech Stack -->
    {#if data.project.techStack}
      <section>
        <h3 class="text-sm font-mono text-slate-500 mb-3">TECH STACK</h3>
        <div class="flex flex-wrap gap-2">
          {#each data.project.techStack as tech}
            <span class="text-sm text-indigo-400 bg-indigo-950/30 border border-indigo-800/50 px-3 py-1 rounded">
              {tech}
            </span>
          {/each}
        </div>
      </section>
    {/if}

    <!-- Demo Placeholder -->
    <section class="p-8 bg-slate-900/50 rounded-xl border border-dashed border-slate-700 text-center">
      <p class="text-slate-400 italic mb-4">
        Interactive Demo for <strong>{data.project.name}</strong>
      </p>
      <p class="text-xs text-slate-500 font-mono">
        In Phase 2, this will embed the live demo component or external link.
      </p>
    </section>

    <!-- Tags -->
    <div class="flex flex-wrap gap-2 pt-8 border-t border-slate-800">
      {#each data.project.tags as tag}
        <span class="text-xs text-slate-500 border border-slate-800 px-2 py-1 rounded">
          #{tag}
        </span>
      {/each}
    </div>
  </article>
</div>
