<script lang="ts">
	import type { SiteConfig } from '$lib/types/data';
	import { browser } from '$app/environment';
	import { trackSignup } from './Analytics.svelte';

	interface OfferProps {
		leadMagnet: SiteConfig['leadMagnet'];
	}

	let { leadMagnet }: OfferProps = $props();

	let email = $state('');
	let isSubmitting = $state(false);
	let message = $state('');
	let messageType = $state<'success' | 'error'>('success');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		if (!browser) return;

		isSubmitting = true;
		message = '';

		try {
			const response = await fetch('/api/signup', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email })
			});

			const data = await response.json();

			if (response.ok) {
				messageType = 'success';
				message = 'Success! Check your email for the download link.';

				// Track successful signup
				trackSignup(email);

				email = '';
			} else {
				messageType = 'error';
				message = data.error || 'Something went wrong. Please try again.';
			}
		} catch (error) {
			messageType = 'error';
			message = 'Network error. Please check your connection and try again.';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<section id="offer" class="py-20 bg-slate-900 text-white">
	<div class="container mx-auto px-6">
		<div class="max-w-4xl mx-auto text-center">
			<!-- Lead Magnet Title -->
			<h2 class="text-4xl md:text-5xl font-bold mb-4">
				{leadMagnet.title}
			</h2>

			<!-- Subtitle -->
			<p class="text-xl text-slate-300 mb-6">
				{leadMagnet.subtitle}
			</p>

			<!-- Description -->
			<p class="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
				{leadMagnet.description}
			</p>

			<!-- Email Signup Form -->
			<form onsubmit={handleSubmit} class="max-w-md mx-auto">
				<div class="flex flex-col sm:flex-row gap-3">
					<input
						type="email"
						bind:value={email}
						placeholder="your@email.com"
						required
						disabled={isSubmitting}
						class="flex-1 px-4 py-3 rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:opacity-50"
					/>
					<button
						type="submit"
						disabled={isSubmitting}
						class="px-8 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						{#if isSubmitting}
							<svg
								class="animate-spin h-5 w-5 text-slate-900"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
							>
								<circle
									class="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									stroke-width="4"
								></circle>
								<path
									class="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
								></path>
							</svg>
							Sending...
						{:else}
							Get Templates
						{/if}
					</button>
				</div>

				<!-- Message Display -->
				{#if message}
					<div
						class="mt-4 p-3 rounded-lg {messageType === 'success'
							? 'bg-green-900/50 text-green-200'
							: 'bg-red-900/50 text-red-200'}"
					>
						{message}
					</div>
				{/if}
			</form>

			<!-- Privacy Note -->
			<p class="text-sm text-slate-500 mt-6">
				No spam. Unsubscribe anytime. Your email stays private.
			</p>
		</div>
	</div>
</section>
