<script lang="ts">
	import { page } from '$app/stores';

	// Svelte 5 Runes: Props with defaults
	let {
		title = 'Untitled',
		date = '2025-01-01',
		tags = [] as string[],
		description = 'A technical deep-dive by Chudi Nnorukam.',
		children
	} = $props();

	// Svelte 5 Derived State for dynamic URL
	let permalink = $derived($page.url.href);

	// Dynamic AEO Schema (TechArticle for blog posts)
	let schema = $derived({
		'@context': 'https://schema.org',
		'@type': 'TechArticle',
		headline: title,
		description: description,
		image: 'https://chudinnorukam.com/og-default.jpg',
		author: {
			'@type': 'Person',
			name: 'Chudi Nnorukam',
			url: 'https://chudinnorukam.com'
		},
		datePublished: date,
		dateModified: date,
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': permalink
		}
	});
</script>

<svelte:head>
	<title>{title} | Chudi Nnorukam</title>
	<meta name="description" content={description} />
	{@html `<script type="application/ld+json">${JSON.stringify(schema)}</script>`}
</svelte:head>

<article class="prose prose-invert prose-lg mx-auto max-w-3xl px-6 py-12">
	<header class="not-prose mb-10 border-b border-slate-800 pb-10">
		<nav class="mb-6">
			<a href="/blog" class="text-sm text-slate-500 transition-colors hover:text-cyan-400">
				← Return to Engine A
			</a>
		</nav>
		<div class="mb-4 flex gap-2">
			{#each tags as tag}
				<span
					class="rounded border border-cyan-900/50 bg-cyan-950/30 px-2 py-1 font-mono text-xs text-cyan-400"
				>
					#{tag}
				</span>
			{/each}
		</div>
		<h1
			class="mb-4 bg-gradient-to-r from-indigo-100 to-white bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
		>
			{title}
		</h1>
		<time class="text-sm text-slate-400">{date}</time>
	</header>

	<div class="selection:bg-indigo-500/30">
		{@render children?.()}
	</div>
</article>
