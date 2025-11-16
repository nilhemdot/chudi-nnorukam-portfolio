<script lang="ts">
	import type { SiteConfig, Projects } from '$lib/types/data';
	import WorkflowDiagram from '$lib/components/WorkflowDiagram.svelte';

	interface AboutProps {
		config: SiteConfig;
		stats: Projects['stats'];
	}

	let { config, stats }: AboutProps = $props();
</script>

<section id="about" class="py-20 bg-white">
	<div class="container mx-auto px-6">
		<div class="max-w-6xl mx-auto">
			<div class="grid md:grid-cols-3 gap-12">
				<!-- Main Content -->
				<div class="md:col-span-2">
					<h2 class="text-4xl font-bold text-slate-900 mb-6">About</h2>

					<!-- Brand Summary -->
					<p class="text-xl text-slate-700 mb-6 leading-relaxed">
						{config.tagline}
					</p>

					<p class="text-lg text-slate-600 mb-6 leading-relaxed">
						{config.mission}
					</p>

					<!-- Unique Edge -->
					<div class="bg-slate-50 border-l-4 border-slate-900 p-6 mb-8">
						<p class="text-slate-700 italic">
							<span class="font-semibold">My edge:</span>
							{config.uniqueEdge}
						</p>
					</div>

					<!-- Voice Quote -->
					<blockquote class="text-lg text-slate-600 italic border-l-4 border-slate-300 pl-6 py-2 mb-12">
						"You don't automate nothing — you first fix something that works."
					</blockquote>

					<!-- How I Work -->
					<div class="mt-12">
						<h3 class="text-2xl font-bold text-slate-900 mb-8 text-center">How I Work</h3>
						<WorkflowDiagram />
					</div>
				</div>

				<!-- Stats Sidebar -->
				<div class="md:col-span-1">
					<div class="bg-slate-900 text-white p-8 rounded-lg shadow-xl">
						<h3 class="text-2xl font-bold mb-6">By the Numbers</h3>

						<div class="space-y-6">
							<div>
								<div class="text-4xl font-bold text-slate-100">{stats.projects}</div>
								<div class="text-slate-300 text-sm mt-1">Projects Shipped</div>
							</div>

							<div>
								<div class="text-4xl font-bold text-slate-100">{stats.automations}</div>
								<div class="text-slate-300 text-sm mt-1">Prompt Systems</div>
							</div>

							<div>
								<div class="text-4xl font-bold text-slate-100">{stats.uptime}</div>
								<div class="text-slate-300 text-sm mt-1">Uptime</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
