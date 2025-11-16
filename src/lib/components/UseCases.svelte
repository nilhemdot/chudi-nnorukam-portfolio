<script lang="ts">
	import { Tabs } from 'bits-ui';
	import { fade } from 'svelte/transition';
	import useCasesData from '$lib/data/use-cases.json';

	const useCases = useCasesData.useCases;
	let selectedTab = $state('solopreneurs');
</script>

<section id="use-cases" class="py-20 bg-slate-50">
	<div class="container mx-auto px-6">
		<div class="max-w-6xl mx-auto">
			<!-- Section Header -->
			<div class="text-center mb-12">
				<h2 class="text-4xl font-bold text-slate-900 mb-4">Built for Your Workflow</h2>
				<p class="text-lg text-slate-600 max-w-2xl mx-auto">
					Choose your path. Same AI systems, tailored for different business models.
				</p>
			</div>

			<!-- Tabs Component -->
			<Tabs.Root bind:value={selectedTab} class="w-full">
				<!-- Tab List -->
				<Tabs.List
					class="flex flex-wrap justify-center gap-2 mb-8 border-b border-slate-200 pb-4"
				>
					{#each useCases as useCase}
						<Tabs.Trigger
							value={useCase.id}
							class="px-6 py-3 text-sm font-semibold rounded-lg transition-all duration-200
                     data-[state=active]:bg-slate-900 data-[state=active]:text-white
                     data-[state=inactive]:bg-white data-[state=inactive]:text-slate-600
                     data-[state=inactive]:hover:bg-slate-100
                     border border-slate-200 data-[state=active]:border-slate-900
                     focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
						>
							{useCase.title}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>

				<!-- Tab Content -->
				{#each useCases as useCase}
					<Tabs.Content value={useCase.id} class="focus:outline-none">
						<div transition:fade={{ duration: 200 }} class="bg-white rounded-lg shadow-lg p-8 md:p-12">
							<!-- Headline -->
							<div class="text-center mb-8">
								<h3 class="text-3xl font-bold text-slate-900 mb-3">
									{useCase.headline}
								</h3>
								<p class="text-lg text-slate-600 max-w-3xl mx-auto">
									{useCase.description}
								</p>
							</div>

							<!-- Benefits Grid -->
							<div class="grid md:grid-cols-2 gap-6 mb-12">
								<div>
									<h4 class="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
										<svg
											class="w-5 h-5 text-green-500"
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
										Key Benefits
									</h4>
									<ul class="space-y-3">
										{#each useCase.benefits as benefit}
											<li class="flex items-start gap-3">
												<span class="text-green-500 mt-1">✓</span>
												<span class="text-slate-700">{benefit}</span>
											</li>
										{/each}
									</ul>
								</div>

								<!-- Example Prompts -->
								<div>
									<h4 class="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
										<svg
											class="w-5 h-5 text-blue-500"
											fill="currentColor"
											viewBox="0 0 20 20"
											aria-hidden="true"
										>
											<path
												d="M13 7H7v6h6V7z"
											/>
											<path
												fill-rule="evenodd"
												d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z"
												clip-rule="evenodd"
											/>
										</svg>
										Example Templates
									</h4>
									<div class="space-y-4">
										{#each useCase.examplePrompts as example}
											<div class="bg-slate-50 p-4 rounded-lg border border-slate-200">
												<h5 class="font-semibold text-slate-900 mb-1 text-sm">
													{example.name}
												</h5>
												<p class="text-sm text-slate-600">
													{example.description}
												</p>
											</div>
										{/each}
									</div>
								</div>
							</div>

							<!-- Best For -->
							<div class="bg-slate-900 text-white p-6 rounded-lg">
								<h4 class="font-semibold mb-2 flex items-center gap-2">
									<svg
										class="w-5 h-5"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
										/>
									</svg>
									Best For
								</h4>
								<p class="text-slate-200">
									{useCase.bestFor}
								</p>
							</div>
						</div>
					</Tabs.Content>
				{/each}
			</Tabs.Root>
		</div>
	</div>
</section>
