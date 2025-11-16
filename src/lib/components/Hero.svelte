<script lang="ts">
	import type { Copy } from '$lib/types/data';
	import { browser } from '$app/environment';
	import ProductDemo from '$lib/components/ProductDemo.svelte';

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

<section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden scroll-mt-0">
	<!-- Background Image with WebP fallback and responsive srcset -->
	<picture class="absolute inset-0 w-full h-full">
		<source
			srcset="/images/golden-gate-bg-640.webp 640w, /images/golden-gate-bg-1280.webp 1280w, /images/golden-gate-bg.webp 1920w"
			type="image/webp"
			sizes="100vw"
		/>
		<source
			srcset="/images/golden-gate-bg-640.jpg 640w, /images/golden-gate-bg-1280.jpg 1280w, /images/golden-gate-bg.jpg 1920w"
			type="image/jpeg"
			sizes="100vw"
		/>
		<img
			src="/images/golden-gate-bg.jpg"
			alt="Golden Gate Bridge background"
			class="w-full h-full object-cover"
			loading="eager"
			fetchpriority="high"
		/>
	</picture>

	<!-- Enhanced Gradient Overlay for Better Contrast -->
	<div class="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-800/75 to-slate-900/85"></div>

	<div class="container mx-auto px-6 py-20 relative z-10">
		<div class="max-w-4xl mx-auto text-center">
			<!-- Headline -->
			<h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
				{copy.headline}
			</h1>

			<!-- Subheadline -->
			<p class="text-xl md:text-2xl text-slate-100 mb-10 max-w-3xl mx-auto drop-shadow-md">
				{copy.subheadline}
			</p>

			<!-- CTA Button -->
			<button
				onclick={handleCTAClick}
				class="inline-flex items-center px-8 py-4 text-lg font-semibold text-slate-900 bg-white rounded-lg hover:bg-slate-100 transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-105"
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

			<!-- Product Demo -->
			<div class="mt-20">
				<ProductDemo />
			</div>

			<!-- Scroll Indicator -->
			<div class="mt-16 animate-bounce">
				<svg
					class="w-6 h-6 mx-auto text-white/60"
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
