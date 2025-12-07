<script lang="ts">
	import { Tabs } from 'bits-ui';
	import { fade } from 'svelte/transition';
	import useCasesData from '$lib/data/use-cases.json';

	const useCases = useCasesData.useCases;
	let selectedTab = $state('solopreneurs');
</script>

<section id="use-cases" class="bg-white py-24">
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-6xl">
			<!-- Section Header -->
			<div class="mb-12 text-center">
				<h2 class="mb-4 flex items-center justify-center gap-2 text-3xl font-bold text-slate-900">
					<!-- Decorative line or icon could go here -->
					Built for Your Workflow
				</h2>
				<div class="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-teal-400"></div>
			</div>

			<!-- Tabs Component -->
			<Tabs.Root bind:value={selectedTab} class="w-full">
				<!-- Tab List -->
				<Tabs.List class="mb-12 flex flex-wrap justify-center gap-2">
					{#each useCases as useCase}
						<Tabs.Trigger
							value={useCase.id}
							class="rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-200
                     focus:outline-none focus:ring-2
                     focus:ring-slate-900 focus:ring-offset-2
                     data-[state=active]:bg-slate-900
                     data-[state=inactive]:bg-slate-100 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200"
						>
							{useCase.title}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>

				<!-- Tab Content -->
				{#each useCases as useCase}
					<Tabs.Content value={useCase.id} class="focus:outline-none">
						<div transition:fade={{ duration: 200 }}>
							<div class="grid gap-8 lg:grid-cols-3">
								<!-- Left Column: Benefits & Templates -->
								<div class="rounded-2xl border border-slate-100 bg-slate-50 p-8 lg:col-span-2">
									<h3 class="mb-8 text-2xl font-bold text-slate-900">
										{useCase.headline}
									</h3>

									<div class="grid gap-8 md:grid-cols-2">
										<!-- Key Benefits -->
										<div>
											<h4 class="mb-4 font-semibold text-slate-900">Key Benefits</h4>
											<ul class="space-y-3">
												{#each useCase.benefits as benefit}
													<li class="flex items-start gap-2 text-sm text-slate-600">
														<span class="mt-0.5 font-bold text-teal-500">•</span>
														{benefit}
													</li>
												{/each}
											</ul>
										</div>

										<!-- Example Templates -->
										<div>
											<h4 class="mb-4 font-semibold text-slate-900">Example Templates</h4>
											<ul class="space-y-3">
												{#each useCase.examplePrompts as example}
													<li class="flex items-start gap-2 text-sm text-slate-600">
														<span class="mt-0.5 font-bold text-blue-500">→</span>
														<span>
															<span class="font-medium text-slate-900">{example.name}:</span>
															{example.description}
														</span>
													</li>
												{/each}
											</ul>
										</div>
									</div>
								</div>

								<!-- Right Column: Best For Card -->
								<div
									class="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-[#0A0F1C] p-8 text-white lg:col-span-1"
								>
									<!-- Background decoration -->
									<div
										class="absolute right-0 top-0 -mr-4 -mt-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 opacity-20 blur-xl"
									></div>

									<div class="relative z-10 text-center">
										<div
											class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm"
										>
											<span class="text-3xl">🚀</span>
										</div>
										<h3 class="mb-2 text-2xl font-bold">Best For</h3>
										<h4 class="mb-6 text-xl font-bold text-blue-400">
											{useCase.title.replace('For ', '')}
										</h4>
										<p class="text-sm leading-relaxed text-slate-300">
											{useCase.bestFor}
										</p>
									</div>
								</div>
							</div>
						</div>
					</Tabs.Content>
				{/each}
			</Tabs.Root>
		</div>
	</div>
</section>
