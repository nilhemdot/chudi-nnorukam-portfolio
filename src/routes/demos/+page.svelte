<script lang="ts">
  import demos from '$lib/data/demos.json';
</script>

<svelte:head>
  <title>Interactive Demos | Chudi Nnorukam</title>
  <meta name="description" content="Live simulations and interactive proof-of-concept demos. See AI systems and algorithms in action." />
</svelte:head>

<div class="max-w-6xl mx-auto py-12 px-4">
  <div class="mb-12 border-b border-slate-800 pb-8">
    <span class="text-xs font-mono text-cyan-400">ENGINE B: INTERACTIVE PROOFS</span>
    <h1 class="text-4xl font-bold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
      Proof of Competence
    </h1>
    <p class="text-slate-400 mt-2">
      Live simulations and interactive components.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each demos as demo}
      <div class="group relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all flex flex-col">
        <div class="aspect-video bg-slate-950 relative flex items-center justify-center border-b border-slate-800 group-hover:bg-slate-900 transition-colors">
          {#if demo.status === 'Live'}
            <div class="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 to-slate-950"></div>
            <span class="text-4xl">🤖</span>
          {:else}
            <span class="text-slate-600 font-mono text-xs border border-slate-700 px-2 py-1 rounded">PENDING</span>
          {/if}
        </div>

        <div class="p-6 flex-1 flex flex-col">
          <h3 class="text-xl font-bold text-slate-100 mb-2">{demo.title}</h3>
          <p class="text-sm text-slate-400 mb-4 flex-1">{demo.description}</p>

          <div class="flex flex-wrap gap-2 mb-6">
            {#each demo.tech as t}
              <span class="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-950/30 px-2 py-1 rounded">
                {t}
              </span>
            {/each}
          </div>

          {#if demo.status === 'Live'}
            <a href="/demos/{demo.id}" class="block w-full text-center py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-medium transition-colors">
              Launch Simulation
            </a>
          {:else}
            <button disabled class="block w-full text-center py-2 bg-slate-800 text-slate-500 rounded font-medium cursor-not-allowed">
              Under Construction
            </button>
          {/if}
        </div>
      </div>
    {/each}
  </div>

  <div class="mt-8 pt-8 border-t border-slate-800">
    <a href="/" class="text-sm text-slate-500 hover:text-cyan-400 transition-colors">
      ← Back to Portfolio
    </a>
  </div>
</div>
