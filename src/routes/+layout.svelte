<script lang="ts">
  import '../app.css';
  import { page } from '$app/stores';
  import Analytics from '$lib/components/Analytics.svelte';

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Blog (Engine A)', href: '/blog' },
    { name: 'Demos (Engine B)', href: '/demos' },
  ];

  // Helper function to check active link
  function isActive(href: string): boolean {
    const pathname = $page.url.pathname;
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  }
</script>

<!-- Skip to main content link for accessibility -->
<a
  href="#main"
  class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
>
  Skip to main content
</a>

<Analytics />

<div class="min-h-screen flex flex-col bg-slate-950 text-slate-100">
  <header class="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b border-slate-800 shadow-lg">
    <nav class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center" aria-label="Main navigation">
      <a href="/" class="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
        Chudi.v2.0
      </a>

      <div class="flex space-x-6 items-center">
        {#each navItems as item}
          <a
            href={item.href}
            class="text-sm font-medium transition-colors {isActive(item.href) ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-300'}"
          >
            {item.name}
          </a>
        {/each}

        <a
          href="/#contact-conversion"
          class="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
        >
          Hire →
        </a>
      </div>
    </nav>
  </header>

  <main id="main" class="flex-grow">
    <slot />
  </main>

  <footer class="bg-slate-900 border-t border-slate-800 mt-16 py-8">
    <div class="max-w-7xl mx-auto px-6 text-center text-xs text-slate-500">
      <p>Strategic Redesign v2.0 Blueprint Implemented - AEO-Optimized Growth Engine</p>
      <p class="mt-2">Copyright &copy; {new Date().getFullYear()} Chudi Nnorukam</p>
    </div>
  </footer>
</div>

<style>
  :root {
    --brand-indigo: #4F46E5;
    --brand-cyan: #06B6D4;
  }
</style>
