<script lang="ts">
	import type { Projects } from '$lib/types/data';

	interface ProjectsProps {
		projects: Projects['projects'];
	}

	let { projects }: ProjectsProps = $props();

	// Filter featured projects
	const featuredProjects = $derived(projects.filter((p) => p.featured));
</script>

<section id="projects" class="py-20 bg-white">
	<div class="container mx-auto px-6">
		<div class="max-w-6xl mx-auto">
			<h2 class="text-4xl font-bold text-slate-900 mb-4 text-center">Featured Projects</h2>
			<p class="text-lg text-slate-600 mb-12 text-center max-w-2xl mx-auto">
				Real-world systems built to solve specific problems. No theory — just working code.
			</p>

			<!-- Projects Grid -->
			<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
				{#each featuredProjects as project}
					<article
						class="group bg-white border border-slate-200 rounded-lg p-6 transition-all duration-200 hover:shadow-xl hover:-translate-y-1 hover:border-slate-300 flex flex-col"
					>
						<!-- Category Badge -->
						<div class="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full mb-4 self-start">
							{project.category}
						</div>

						<!-- Project Name -->
						<h3 class="text-xl font-bold text-slate-900 mb-3">
							{project.name}
						</h3>

						<!-- Tagline -->
						<p class="text-sm text-slate-600 italic mb-3">
							{project.tagline}
						</p>

						<!-- Description -->
						<p class="text-slate-700 mb-4 leading-relaxed flex-grow">
							{project.description}
						</p>

						<!-- Tags -->
						{#if project.tags && project.tags.length > 0}
							<div class="flex flex-wrap gap-2 mb-4">
								{#each project.tags as tag}
									<span class="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded">
										{tag}
									</span>
								{/each}
							</div>
						{/if}

						<!-- Learn More Link -->
						<div class="mt-auto pt-4 border-t border-slate-100">
							<button
								type="button"
								class="text-slate-600 group-hover:text-slate-900 text-sm font-medium flex items-center gap-1 transition-colors"
								aria-label="Learn more about {project.name}"
							>
								<span>Coming soon</span>
								<svg
									class="w-4 h-4 transition-transform group-hover:translate-x-1"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
								</svg>
							</button>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
