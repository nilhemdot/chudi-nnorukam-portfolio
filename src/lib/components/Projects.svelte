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

<section id="projects" class="bg-slate-50 py-24">
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-7xl">
			<h2 class="mb-12 text-3xl font-bold text-slate-900">Featured Projects</h2>

			<!-- Projects Grid -->
			<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3" use:autoAnimate>
				{#each featuredProjects as project}
					<div
						class="group flex h-full flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md"
					>
						<!-- Header with Icon/Image placeholder -->
						<div class="mb-6 flex items-start justify-between">
							<div
								class="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 text-xl font-bold text-white shadow-lg"
							>
								{project.name.charAt(0)}
							</div>
							<!-- Optional: Status or Type indicator could go here -->
						</div>

						<!-- Project Name -->
						<h3 class="mb-2 text-xl font-bold text-slate-900">
							{project.name}
						</h3>

						<!-- Description -->
						<p class="mb-6 flex-grow text-sm leading-relaxed text-slate-600">
							{project.description}
						</p>

						<!-- Tags -->
						{#if project.tags && project.tags.length > 0}
							<div class="mb-6 flex flex-wrap gap-2">
								{#each project.tags.slice(0, 3) as tag}
									<span
										class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
									>
										{tag}
									</span>
								{/each}
							</div>
						{/if}

						<!-- View Details Button -->
						<button
							type="button"
							class="mt-auto flex items-center text-sm font-semibold text-slate-900 transition-colors group-hover:text-blue-600"
							onclick={() => toggleExpand(project.id)}
						>
							View details
							<svg
								class="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M17 8l4 4m0 0l-4 4m4-4H3"
								/>
							</svg>
						</button>

						<!-- Expanded Content (Overlay or Inline) -->
						{#if expandedId === project.id}
							<div
								class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
								transition:scale={{ duration: 200 }}
							>
								<div
									class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
									onclick={(e) => e.stopPropagation()}
								>
									<div class="mb-6 flex items-start justify-between">
										<h3 class="text-2xl font-bold text-slate-900">{project.name}</h3>
										<button
											class="text-slate-400 hover:text-slate-600"
											onclick={() => toggleExpand(project.id)}
										>
											<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
												><path
													stroke-linecap="round"
													stroke-linejoin="round"
													stroke-width="2"
													d="M6 18L18 6M6 6l12 12"
												></path></svg
											>
										</button>
									</div>

									<div class="space-y-6">
										<div>
											<h4 class="mb-2 font-semibold text-slate-900">Challenge</h4>
											<p class="text-slate-600">{project.problem}</p>
										</div>
										<div>
											<h4 class="mb-2 font-semibold text-slate-900">Solution</h4>
											<p class="text-slate-600">{project.solution}</p>
										</div>
										<div>
											<h4 class="mb-2 font-semibold text-slate-900">Results</h4>
											<p class="text-slate-600">{project.results}</p>
										</div>
										{#if project.techStack}
											<div>
												<h4 class="mb-2 font-semibold text-slate-900">Tech Stack</h4>
												<div class="flex flex-wrap gap-2">
													{#each project.techStack as tech}
														<span class="rounded bg-slate-100 px-2 py-1 text-sm text-slate-700"
															>{tech}</span
														>
													{/each}
												</div>
											</div>
										{/if}
									</div>
								</div>
								<!-- Backdrop click to close -->
								<button
									class="absolute inset-0 -z-10 h-full w-full cursor-default"
									onclick={() => toggleExpand(project.id)}
									aria-label="Close modal"
								></button>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
