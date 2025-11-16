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
	let showPreview = $state(false);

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
			<p class="text-lg text-slate-400 mb-6 max-w-2xl mx-auto">
				{leadMagnet.description}
			</p>

			<!-- What's Inside Preview -->
			<div class="mb-8">
				<button
					type="button"
					onclick={() => (showPreview = !showPreview)}
					class="text-slate-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-2 mx-auto"
					aria-expanded={showPreview}
					aria-controls="template-preview"
				>
					<svg
						class="w-4 h-4 transition-transform {showPreview ? 'rotate-180' : ''}"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
					</svg>
					{showPreview ? 'Hide' : 'See'} what's inside
				</button>

				{#if showPreview}
					<div id="template-preview" class="mt-4 p-6 bg-slate-800 rounded-lg text-left max-w-2xl mx-auto">
						<ul class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-300">
							<li class="flex items-start gap-2">
								<span class="text-green-400 mt-0.5">✓</span>
								<span>Customer research prompts</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="text-green-400 mt-0.5">✓</span>
								<span>Content generation workflows</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="text-green-400 mt-0.5">✓</span>
								<span>Email automation templates</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="text-green-400 mt-0.5">✓</span>
								<span>Social media scheduling</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="text-green-400 mt-0.5">✓</span>
								<span>Lead qualification scripts</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="text-green-400 mt-0.5">✓</span>
								<span>Analytics & reporting setups</span>
							</li>
						</ul>
					</div>
				{/if}
			</div>

			<!-- Email Signup Form -->
			<form onsubmit={handleSubmit} class="max-w-md mx-auto">
				<div class="flex flex-col sm:flex-row gap-3">
					<label for="offer-email" class="sr-only">Email address</label>
					<input
						id="offer-email"
						type="email"
						bind:value={email}
						placeholder="your@email.com"
						required
						disabled={isSubmitting}
						aria-required="true"
						aria-invalid={messageType === 'error' && message !== ''}
						aria-describedby={message ? 'signup-message' : 'privacy-note'}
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
						id="signup-message"
						role={messageType === 'error' ? 'alert' : 'status'}
						aria-live="polite"
						class="mt-4 p-3 rounded-lg {messageType === 'success'
							? 'bg-green-900/50 text-green-200'
							: 'bg-red-900/50 text-red-200'}"
					>
						{message}
					</div>
				{/if}

				<!-- Delivery Confirmation -->
				{#if !message}
					<p class="text-sm text-slate-400 mt-4">
						✓ Instant delivery to your inbox
					</p>
				{/if}
			</form>

			<!-- Privacy Note -->
			<p id="privacy-note" class="text-sm text-slate-500 mt-6">
				No spam. Unsubscribe anytime. <a href="/privacy" class="underline hover:text-slate-400 transition-colors">Privacy Policy</a>
			</p>
		</div>
	</div>
</section>
