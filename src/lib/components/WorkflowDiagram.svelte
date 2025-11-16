<script lang="ts">
	import { inview } from 'svelte-inview';
	import { Spring } from 'svelte/motion';
	import { browser } from '$app/environment';

	interface WorkflowStep {
		icon: string;
		title: string;
		description: string;
		delay: number;
	}

	let {
		steps = [
			{
				icon: '🎯',
				title: 'Your Challenge',
				description: 'Share your workflow pain point or automation goal',
				delay: 0
			},
			{
				icon: '🔍',
				title: 'AI Audit',
				description: 'I analyze your process and identify automation opportunities',
				delay: 200
			},
			{
				icon: '✨',
				title: 'Custom Prompts',
				description: 'Tailored prompt templates built for your specific use case',
				delay: 400
			},
			{
				icon: '⚡',
				title: 'Automation Setup',
				description: 'Integration with n8n, Make, or your preferred platform',
				delay: 600
			},
			{
				icon: '📈',
				title: 'Results',
				description: 'Track time saved, improved quality, and process efficiency',
				delay: 800
			}
		] as WorkflowStep[]
	} = $props();

	let isVisible = $state(false);
	const prefersReducedMotion = browser
		? window.matchMedia('(prefers-reduced-motion: reduce)').matches
		: false;

	// Create springs for each step
	const stepStates = steps.map(
		() =>
			new Spring(
				{ opacity: 0, x: prefersReducedMotion ? 0 : -30 },
				{
					stiffness: 0.1,
					damping: 0.5
				}
			)
	);

	// Trigger animations when component comes into view
	$effect(() => {
		if (isVisible && !prefersReducedMotion) {
			steps.forEach((step, index) => {
				setTimeout(() => {
					stepStates[index].set({ opacity: 1, x: 0 });
				}, step.delay);
			});
		} else if (isVisible && prefersReducedMotion) {
			// Show all immediately if reduced motion preferred
			stepStates.forEach((state) => {
				state.set({ opacity: 1, x: 0 });
			});
		}
	});
</script>

<div
	class="w-full max-w-6xl mx-auto"
	use:inview={{ unobserveOnEnter: true, rootMargin: '-50px' }}
	oninview_change={(event) => {
		const { inView } = event.detail;
		isVisible = inView;
	}}
>
	<!-- Desktop: Horizontal Layout -->
	<div class="hidden md:flex items-center justify-between gap-4">
		{#each steps as step, index}
			<!-- Step -->
			<div
				class="flex-1"
				style="opacity: {stepStates[index].current.opacity}; transform: translateX({stepStates[
					index
				].current.x}px)"
			>
				<div class="flex flex-col items-center text-center">
					<!-- Icon -->
					<div
						class="w-16 h-16 flex items-center justify-center bg-slate-900 text-white text-2xl rounded-full mb-4 shadow-lg"
					>
						{step.icon}
					</div>

					<!-- Title -->
					<h3 class="text-lg font-bold text-slate-900 mb-2">
						{step.title}
					</h3>

					<!-- Description -->
					<p class="text-sm text-slate-600 leading-relaxed">
						{step.description}
					</p>
				</div>
			</div>

			<!-- Arrow (skip after last step) -->
			{#if index < steps.length - 1}
				<div
					class="flex-shrink-0 text-slate-400"
					style="opacity: {stepStates[index].current.opacity}"
				>
					<svg
						class="w-8 h-8"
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
				</div>
			{/if}
		{/each}
	</div>

	<!-- Mobile: Vertical Layout -->
	<div class="md:hidden space-y-6">
		{#each steps as step, index}
			<div
				class="flex items-start gap-4"
				style="opacity: {stepStates[index].current.opacity}; transform: translateX({stepStates[
					index
				].current.x}px)"
			>
				<!-- Number Circle -->
				<div
					class="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-slate-900 text-white text-xl rounded-full shadow-lg"
				>
					{step.icon}
				</div>

				<!-- Content -->
				<div class="flex-1">
					<h3 class="text-lg font-bold text-slate-900 mb-1">
						{step.title}
					</h3>
					<p class="text-sm text-slate-600 leading-relaxed">
						{step.description}
					</p>
				</div>
			</div>

			<!-- Vertical Connector Line (skip after last step) -->
			{#if index < steps.length - 1}
				<div
					class="ml-6 h-8 w-0.5 bg-slate-300"
					style="opacity: {stepStates[index].current.opacity}"
				></div>
			{/if}
		{/each}
	</div>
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
