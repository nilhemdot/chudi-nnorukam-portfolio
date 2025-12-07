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
			'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
		scale:
			'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
		lock: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
	};
</script>

<section id="approach" class="bg-white py-24">
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-6xl">
			<div class="mb-12 text-left">
				<h2 class="mb-4 text-3xl font-bold text-slate-900">My Approach</h2>
				<p class="max-w-2xl text-lg text-slate-600">
					I build systems that work quietly in the background, not shiny demos that fall apart under
					real-world use.
				</p>
			</div>

			<!-- Benefits Grid -->
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each benefits as benefit}
					<div
						class="group rounded-xl border border-slate-100 bg-slate-50 p-6 transition-colors hover:border-slate-200"
					>
						<!-- Icon -->
						<div class="mb-4">
							<div
								class="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-100 bg-white shadow-sm transition-transform duration-200 group-hover:scale-110"
							>
								<svg
									class="h-5 w-5 text-slate-900"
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
						<h3 class="mb-2 text-lg font-bold text-slate-900">
							{benefit.title}
						</h3>

						<!-- Description -->
						<p class="text-sm leading-relaxed text-slate-600">
							{benefit.description}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
