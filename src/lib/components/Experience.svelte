<script lang="ts">
	import type { Experience } from '$lib/types/data';

	interface ExperienceProps {
		timeline: Experience['timeline'];
	}

	let { timeline }: ExperienceProps = $props();
</script>

<section id="experience" class="py-20 bg-slate-50">
	<div class="container mx-auto px-6">
		<div class="max-w-4xl mx-auto">
			<h2 class="text-4xl font-bold text-slate-900 mb-12 text-center">Experience</h2>

			<!-- Timeline -->
			<div class="relative">
				<!-- Timeline Line -->
				<div
					class="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-slate-300"
				></div>

				<!-- Timeline Items -->
				<div class="space-y-12">
					{#each timeline as item, index}
						<div class="relative">
							<!-- Timeline Dot -->
							<div
								class="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-slate-900 rounded-full border-4 border-white shadow"
							></div>

							<!-- Content -->
							<div
								class="ml-8 md:ml-0 md:w-1/2 {index % 2 === 0 ? 'md:pr-12' : 'md:ml-auto md:pl-12'}"
							>
								<div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
									<!-- Period -->
									<div class="text-sm font-semibold text-slate-500 mb-2">
										{item.period}
									</div>

									<!-- Role & Company -->
									<h3 class="text-xl font-bold text-slate-900 mb-1">
										{item.role}
									</h3>
									<div class="text-slate-600 mb-4">{item.company}</div>

									<!-- Description -->
									<p class="text-slate-700 mb-4 leading-relaxed">
										{item.description}
									</p>

									<!-- Highlights -->
									{#if item.highlights && item.highlights.length > 0}
										<ul class="space-y-2">
											{#each item.highlights as highlight}
												<li class="flex items-start">
													<svg
														class="w-5 h-5 text-slate-900 mr-2 mt-0.5 flex-shrink-0"
														fill="currentColor"
														viewBox="0 0 20 20"
														aria-hidden="true"
													>
														<path
															fill-rule="evenodd"
															d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
															clip-rule="evenodd"
														/>
													</svg>
													<span class="text-slate-700 text-sm">{highlight}</span>
												</li>
											{/each}
										</ul>
									{/if}
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
