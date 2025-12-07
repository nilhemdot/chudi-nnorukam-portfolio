<script lang="ts">
	import type { Copy } from '$lib/types/data';
	import { browser } from '$app/environment';

	interface HeroProps {
		copy: Copy['hero'];
	}

	let { copy }: HeroProps = $props();

	function scrollToProjects() {
		if (browser) {
			const target = document.getElementById('projects');
			if (target) {
				target.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		}
	}
</script>

<section
	id="hero"
	class="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0F1C] pt-20"
>
	<!-- Background Effects -->
	<div class="pointer-events-none absolute inset-0 overflow-hidden">
		<div
			class="absolute left-1/2 top-0 h-[500px] w-[1000px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px]"
		></div>
	</div>

	<div class="container relative z-10 mx-auto px-6">
		<div class="mx-auto max-w-5xl text-center">
			<!-- Headline -->
			<h1 class="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
				Stop prompting from scratch. <br class="hidden md:block" />
				<span class="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
					Start shipping faster.
				</span>
			</h1>

			<!-- Subheadline -->
			<p class="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-gray-400">
				I build agent-based workflows that turn complexity into clarity. Helping solopreneurs and
				teams ship faster.
			</p>

			<!-- Buttons -->
			<div class="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<button
					onclick={scrollToProjects}
					class="w-full rounded-lg bg-white px-8 py-4 font-bold text-slate-900 shadow-lg transition-colors hover:bg-gray-100 hover:shadow-xl sm:w-auto"
				>
					View My Projects
				</button>
				<a
					href="/resume.pdf"
					target="_blank"
					class="w-full rounded-lg border border-gray-700 bg-transparent px-8 py-4 font-semibold text-white transition-colors hover:bg-white/5 sm:w-auto"
				>
					Download Resume
				</a>
			</div>

			<!-- Dashboard Image -->
			<div
				class="relative overflow-hidden rounded-xl border border-gray-800 bg-gray-900/50 shadow-2xl backdrop-blur-sm"
			>
				<div
					class="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0F1C] via-transparent to-transparent"
				></div>
				<img
					src="/dashboard-preview.png"
					alt="Agent Workflow Dashboard"
					class="h-auto w-full object-cover opacity-90"
					width="1200"
					height="675"
				/>

				<!-- Floating UI Elements (Decorative) -->
				<div
					class="animate-float absolute left-10 top-10 hidden rounded-lg border border-slate-700 bg-slate-800/90 p-4 shadow-lg backdrop-blur-md md:block"
				>
					<div class="mb-2 flex items-center gap-3">
						<div class="h-3 w-3 rounded-full bg-green-400"></div>
						<span class="font-mono text-xs text-green-400">Agent Active</span>
					</div>
					<div class="space-y-2">
						<div class="h-2 w-24 rounded bg-slate-600"></div>
						<div class="h-2 w-16 rounded bg-slate-600"></div>
					</div>
				</div>

				<div
					class="animate-float-delayed absolute bottom-20 right-10 hidden rounded-lg border border-slate-700 bg-slate-800/90 p-4 shadow-lg backdrop-blur-md md:block"
				>
					<div class="flex items-center gap-3">
						<div
							class="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20 text-purple-400"
						>
							<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
								><path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M13 10V3L4 14h7v7l9-11h-7z"
								></path></svg
							>
						</div>
						<div>
							<div class="text-xs text-gray-400">Efficiency Boost</div>
							<div class="text-sm font-bold text-white">+320%</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	@keyframes float {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-10px);
		}
	}
	@keyframes float-delayed {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-10px);
		}
	}
	.animate-float {
		animation: float 6s ease-in-out infinite;
	}
	.animate-float-delayed {
		animation: float-delayed 7s ease-in-out infinite 1s;
	}
</style>
