<script lang="ts">
	import { inview } from 'svelte-inview';
	import { Spring } from 'svelte/motion';
	import { browser } from '$app/environment';

	interface Annotation {
		position: 'top-left' | 'top-right' | 'center' | 'bottom-left' | 'bottom-right';
		text: string;
		delay: number;
	}

	interface ProductDemoProps {
		imageSrc?: string;
		imageAlt?: string;
		annotations?: Annotation[];
	}

	let {
		imageSrc = '/images/demo/prompt-template.webp',
		imageAlt = 'AI Prompt Template: Customer Research Analyzer with context variables, structured output, and error handling',
		annotations = [
			{
				position: 'top-left',
				text: '{{User context variables}}',
				delay: 300
			},
			{
				position: 'center',
				text: 'Structured output format',
				delay: 600
			},
			{
				position: 'bottom-right',
				text: 'Error handling logic',
				delay: 900
			}
		]
	}: ProductDemoProps = $props();

	let isVisible = $state(false);
	const prefersReducedMotion = browser
		? window.matchMedia('(prefers-reduced-motion: reduce)').matches
		: false;

	// Create springs for each annotation
	const annotationStates = annotations.map(
		() =>
			new Spring(
				{ opacity: 0, y: prefersReducedMotion ? 0 : 20 },
				{
					stiffness: 0.1,
					damping: 0.5
				}
			)
	);

	// Trigger animations when component comes into view
	$effect(() => {
		if (isVisible && !prefersReducedMotion) {
			annotations.forEach((annotation, index) => {
				setTimeout(() => {
					annotationStates[index].set({ opacity: 1, y: 0 });
				}, annotation.delay);
			});
		} else if (isVisible && prefersReducedMotion) {
			// Show all immediately if reduced motion preferred
			annotationStates.forEach((state) => {
				state.set({ opacity: 1, y: 0 });
			});
		}
	});

	// Position classes for annotations
	const positionClasses = {
		'top-left': 'top-4 left-4 md:top-8 md:left-8',
		'top-right': 'top-4 right-4 md:top-8 md:right-8',
		center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
		'bottom-left': 'bottom-4 left-4 md:bottom-8 md:left-8',
		'bottom-right': 'bottom-4 right-4 md:bottom-8 md:right-8'
	};
</script>

<div
	class="relative w-full max-w-5xl mx-auto"
	use:inview={{ unobserveOnEnter: true, rootMargin: '-100px' }}
	oninview_change={(event) => {
		const { inView } = event.detail;
		isVisible = inView;
	}}
>
	<!-- Product demo image with WebP and JPG fallback -->
	<div class="relative aspect-[3/2] rounded-lg shadow-2xl overflow-hidden">
		<picture>
			<source srcset="{imageSrc}" type="image/webp" />
			<source srcset="/images/demo/prompt-template.jpg" type="image/jpeg" />
			<img
				src="/images/demo/prompt-template.jpg"
				alt={imageAlt}
				class="w-full h-full object-cover"
				loading="lazy"
			/>
		</picture>

		<!-- Annotations -->
		{#each annotations as annotation, index}
			<div
				class="absolute {positionClasses[
					annotation.position
				]} pointer-events-none z-10"
				style="opacity: {annotationStates[index].current.opacity}; transform: translateY({annotationStates[
					index
				].current.y}px) {annotation.position === 'center' ? 'translate(-50%, -50%)' : ''}"
			>
				<div class="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-xl border border-slate-700">
					<!-- Animated pulse dot -->
					<span
						class="w-2 h-2 bg-green-400 rounded-full"
						class:animate-pulse={!prefersReducedMotion}
					></span>
					<span class="text-sm font-medium whitespace-nowrap">{annotation.text}</span>
				</div>

				<!-- Connection line from annotation to target -->
				<svg
					class="absolute w-6 h-6 text-slate-900 {annotation.position.includes('left')
						? 'left-full'
						: 'right-full'} top-1/2 -translate-y-1/2"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<circle cx="12" cy="12" r="3" />
				</svg>
			</div>
		{/each}
	</div>

	<!-- Caption -->
	<p class="mt-4 text-center text-sm text-slate-500">
		Example: Structured prompt template with context handling and error management
	</p>
</div>

<style>
	/* Ensure smooth transitions respect user preferences */
	@media (prefers-reduced-motion: reduce) {
		* {
			animation-duration: 0.01ms !important;
			animation-iteration-count: 1 !important;
			transition-duration: 0.01ms !important;
		}
	}
</style>
