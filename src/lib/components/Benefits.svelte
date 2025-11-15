<script lang="ts">
	import type { Copy } from '$lib/types/data';

	interface BenefitsProps {
		benefits: Copy['benefits'];
	}

	let { benefits }: BenefitsProps = $props();

	// Icon mapping
	const iconPaths: Record<string, string> = {
		zap: 'M13 10V3L4 14h7v7l9-11h-7z',
		'shield-check':
			'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
		network:
			'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
		users:
			'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
	};
</script>

<section id="benefits" class="py-20 bg-slate-50">
	<div class="container mx-auto px-6">
		<div class="max-w-6xl mx-auto">
			<h2 class="text-4xl font-bold text-slate-900 mb-4 text-center">My Approach</h2>
			<p class="text-lg text-slate-600 mb-12 text-center max-w-2xl mx-auto">
				I build systems that work quietly in the background, not shiny demos that fall apart under
				real-world use.
			</p>

			<!-- Benefits Grid -->
			<div class="grid md:grid-cols-2 gap-8">
				{#each benefits as benefit}
					<div class="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
						<!-- Icon -->
						<div class="mb-4">
							<div class="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
								<svg
									class="w-6 h-6 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d={iconPaths[benefit.icon] || iconPaths.zap}
									/>
								</svg>
							</div>
						</div>

						<!-- Title -->
						<h3 class="text-xl font-bold text-slate-900 mb-3">
							{benefit.title}
						</h3>

						<!-- Description -->
						<p class="text-slate-700 leading-relaxed">
							{benefit.description}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
