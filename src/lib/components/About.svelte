<script lang="ts">
	import type { SiteConfig, Projects } from '$lib/types/data';
	import WorkflowDiagram from '$lib/components/WorkflowDiagram.svelte';

	interface AboutProps {
		config: SiteConfig;
		stats: Projects['stats'];
	}

	let { config, stats }: AboutProps = $props();
</script>

<section id="about" class="py-24 bg-white">
	<div class="container mx-auto px-6">
		<div class="grid lg:grid-cols-3 gap-12 items-start">
			<!-- Column 1: About Text -->
			<div class="space-y-6">
				<h2 class="text-3xl font-bold text-slate-900">About</h2>
				<p class="text-lg text-slate-600 leading-relaxed">
					{config.tagline}
				</p>
				<p class="text-base text-slate-600 leading-relaxed">
					{config.mission}
				</p>
				<blockquote class="text-lg text-slate-800 italic border-l-4 border-slate-900 pl-4 py-1">
					"I tecrer haser oromed earve chenge arond, the ssam of one parrans nns-woming che ovenruation of toan. - Chudi Nnorukam."
				</blockquote>
				
				<!-- Edge/Approach Icon/Card -->
				<div class="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-4">
					<div class="p-2 bg-white rounded shadow-sm">
						<svg class="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
					</div>
					<div>
						<p class="font-semibold text-slate-900">Automation First</p>
						<p class="text-sm text-slate-600">I am starest stsoling and ensice nihers to autmation ophanisesten.</p>
					</div>
				</div>
			</div>

			<!-- Column 2: By the Numbers -->
			<div class="bg-[#0A0F1C] text-white p-8 rounded-2xl shadow-2xl">
				<h3 class="text-xl font-semibold mb-8">By the Numbers</h3>
				<div class="space-y-8">
					<div>
						<div class="text-5xl font-bold text-white">{stats.projects}+</div>
						<div class="text-gray-400 text-sm mt-2">Projects Shipped</div>
					</div>
					<div>
						<div class="text-5xl font-bold text-white">{stats.automations}+</div>
						<div class="text-gray-400 text-sm mt-2">Prompt Systems</div>
					</div>
					<div>
						<div class="text-5xl font-bold text-white">{stats.uptime}%</div>
						<div class="text-gray-400 text-sm mt-2">Uptime</div>
					</div>
				</div>
			</div>

			<!-- Column 3: How I Work -->
			<div>
				<h3 class="text-3xl font-bold text-slate-900 mb-8">How I Work</h3>
				<WorkflowDiagram />
			</div>
		</div>
	</div>
</section>
