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
		imageSrc = '/images/demo/prompt-template-placeholder.svg',
		imageAlt = 'AI Prompt Template Demo',
		annotations = [
			{
				position: 'top-left',
				text: 'User context variables',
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
	<!-- TODO: Replace with actual prompt template screenshot -->
	<!-- Placeholder mockup container -->
	<div class="relative aspect-[3/2] bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg shadow-2xl overflow-hidden">
		<!-- Placeholder grid pattern to simulate document -->
		<svg class="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
			<defs>
				<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
					<path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="1" />
				</pattern>
			</defs>
			<rect width="100%" height="100%" fill="url(#grid)" />
		</svg>

		<!-- Placeholder document structure -->
		<div class="relative p-8 md:p-12">
			<div class="space-y-4">
				<!-- Header bars -->
				<div class="h-8 bg-slate-300 rounded w-3/4 animate-pulse"></div>
				<div class="h-4 bg-slate-200 rounded w-1/2 animate-pulse"></div>

				<!-- Content blocks -->
				<div class="mt-8 space-y-3">
					<div class="h-3 bg-slate-200 rounded w-full"></div>
					<div class="h-3 bg-slate-200 rounded w-5/6"></div>
					<div class="h-3 bg-slate-200 rounded w-4/6"></div>
				</div>

				<!-- Code block simulation -->
				<div class="mt-6 bg-slate-900 rounded p-4 space-y-2">
					<div class="h-2 bg-green-400 rounded w-1/3 opacity-70"></div>
					<div class="h-2 bg-blue-400 rounded w-2/3 opacity-70"></div>
					<div class="h-2 bg-purple-400 rounded w-1/2 opacity-70"></div>
				</div>

				<!-- More content -->
				<div class="mt-6 space-y-3">
					<div class="h-3 bg-slate-200 rounded w-full"></div>
					<div class="h-3 bg-slate-200 rounded w-4/5"></div>
				</div>
			</div>
		</div>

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
