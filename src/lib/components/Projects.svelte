<script lang="ts">
	import type { Projects } from '$lib/types/data';
	import { scale } from 'svelte/transition';
	import { autoAnimate } from '@formkit/auto-animate';

	interface ProjectsProps {
		projects: Projects['projects'];
	}

	let { projects }: ProjectsProps = $props();

	// Filter featured projects
	const featuredProjects = $derived(projects.filter((p) => p.featured));

	// Track which project is expanded
	let expandedId = $state<number | null>(null);

	function toggleExpand(projectId: number) {
		expandedId = expandedId === projectId ? null : projectId;
	}
</script>

<section id="projects" class="py-20 bg-white">
	<div class="container mx-auto px-6">
		<div class="max-w-6xl mx-auto">
			<h2 class="text-4xl font-bold text-slate-900 mb-4 text-center">Featured Projects</h2>
			<p class="text-lg text-slate-600 mb-12 text-center max-w-2xl mx-auto">
				Real-world systems built to solve specific problems. No theory — just working code.
			</p>

			<!-- Projects Grid -->
			<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" use:autoAnimate>
				{#each featuredProjects as project}
					<div
						class="group bg-white border border-slate-200 rounded-lg p-6 transition-all duration-200 hover:shadow-xl hover:-translate-y-1 hover:border-slate-300 flex flex-col cursor-pointer"
						onclick={() => toggleExpand(project.id)}
						onkeydown={(e) => {
							if (e.key === 'Enter' || e.key === ' ') {
								e.preventDefault();
								toggleExpand(project.id);
							}
						}}
						tabindex="0"
						role="button"
						aria-expanded={expandedId === project.id}
						aria-label="{expandedId === project.id ? 'Collapse' : 'Expand'} details for {project.name}"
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
						<p class="text-slate-700 mb-4 leading-relaxed {expandedId === project.id ? '' : 'flex-grow'}">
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

						<!-- Expanded Content -->
						{#if expandedId === project.id && project.problem}
							<div transition:scale={{ duration: 200 }} class="mt-4 space-y-4 border-t border-slate-100 pt-4">
								<!-- Problem -->
								<div>
									<h4 class="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
										<span class="text-red-500">🎯</span>
										Challenge
									</h4>
									<p class="text-sm text-slate-700 leading-relaxed">
										{project.problem}
									</p>
								</div>

								<!-- Solution -->
								<div>
									<h4 class="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
										<span class="text-blue-500">⚡</span>
										Solution
									</h4>
									<p class="text-sm text-slate-700 leading-relaxed">
										{project.solution}
									</p>
								</div>

								<!-- Results -->
								<div>
									<h4 class="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
										<span class="text-green-500">📈</span>
										Results
									</h4>
									<p class="text-sm text-slate-700 leading-relaxed">
										{project.results}
									</p>
								</div>

								<!-- Tech Stack -->
								{#if project.techStack && project.techStack.length > 0}
									<div>
										<h4 class="text-sm font-semibold text-slate-900 mb-2">Tech Stack</h4>
										<div class="flex flex-wrap gap-2">
											{#each project.techStack as tech}
												<span class="px-2 py-1 bg-slate-900 text-white text-xs rounded font-mono">
													{tech}
												</span>
											{/each}
										</div>
									</div>
								{/if}
							</div>
						{/if}

						<!-- Toggle Button -->
						<div class="mt-auto pt-4 {expandedId === project.id ? 'mt-4' : ''} border-t border-slate-100">
							<button
								type="button"
								class="text-slate-600 group-hover:text-slate-900 text-sm font-medium flex items-center gap-1 transition-colors w-full justify-center"
								aria-label="{expandedId === project.id ? 'Collapse' : 'Expand'} details for {project.name}"
							>
								<span>{expandedId === project.id ? 'Show less' : 'View details'}</span>
								<svg
									class="w-4 h-4 transition-transform {expandedId === project.id ? 'rotate-90' : ''} group-hover:translate-x-1"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
								</svg>
							</button>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
