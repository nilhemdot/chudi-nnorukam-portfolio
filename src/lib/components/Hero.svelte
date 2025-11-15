<script lang="ts">
	import type { Copy } from '$lib/types/data';
	import { browser } from '$app/environment';

	interface HeroProps {
		copy: Copy['hero'];
		ctaTarget?: string;
	}

	let { copy, ctaTarget = 'offer' }: HeroProps = $props();

	function handleCTAClick() {
		if (browser) {
			const target = document.getElementById(ctaTarget);
			if (target) {
				target.scrollIntoView({ behavior: 'smooth', block: 'start' });
				window.history.pushState({}, '', `#${ctaTarget}`);
			}
		}
	}
</script>

<section class="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
	<div class="container mx-auto px-6 py-20">
		<div class="max-w-4xl mx-auto text-center">
			<!-- Headline -->
			<h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
				{copy.headline}
			</h1>

			<!-- Subheadline -->
			<p class="text-xl md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto">
				{copy.subheadline}
			</p>

			<!-- CTA Button -->
			<button
				onclick={handleCTAClick}
				class="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-200 shadow-lg hover:shadow-xl"
			>
				{copy.cta}
				<svg
					class="ml-2 w-5 h-5"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M13 7l5 5m0 0l-5 5m5-5H6"
					/>
				</svg>
			</button>

			<!-- Scroll Indicator -->
			<div class="mt-16 animate-bounce">
				<svg
					class="w-6 h-6 mx-auto text-slate-400"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M19 9l-7 7-7-7"
					/>
				</svg>
			</div>
		</div>
	</div>
</section>
