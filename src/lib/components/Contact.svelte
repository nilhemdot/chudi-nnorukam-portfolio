<script lang="ts">
	import type { SiteConfig } from '$lib/types/data';
	import { browser } from '$app/environment';
	import { trackContact } from './Analytics.svelte';

	interface ContactProps {
		email: SiteConfig['email'];
	}

	let { email: contactEmail }: ContactProps = $props();

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let isSubmitting = $state(false);
	let statusMessage = $state('');
	let messageType = $state<'success' | 'error'>('success');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		if (!browser) return;

		isSubmitting = true;
		statusMessage = '';

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, message })
			});

			const data = await response.json();

			if (response.ok) {
				messageType = 'success';
				statusMessage = "Message sent! I'll get back to you soon.";

				// Track successful contact
				trackContact();

				name = '';
				email = '';
				message = '';
			} else {
				messageType = 'error';
				statusMessage = data.error || 'Something went wrong. Please try again.';
			}
		} catch (error) {
			messageType = 'error';
			statusMessage = 'Network error. Please check your connection and try again.';
		} finally {
			isSubmitting = false;
		}
	}
</script>

<section id="contact" class="py-20 bg-white">
	<div class="container mx-auto px-6">
		<div class="max-w-3xl mx-auto">
			<h2 class="text-4xl font-bold text-slate-900 mb-4 text-center">Get in Touch</h2>
			<p class="text-lg text-slate-600 mb-10 text-center">
				Have a project in mind? Let's talk about how AI systems can solve your specific problem.
			</p>

			<!-- Contact Form -->
			<form onsubmit={handleSubmit} class="space-y-6">
				<!-- Name Field -->
				<div>
					<label for="name" class="block text-sm font-semibold text-slate-700 mb-2">
						Name <span class="text-red-600" aria-label="required">*</span>
					</label>
					<input
						type="text"
						id="name"
						bind:value={name}
						required
						disabled={isSubmitting}
						maxlength="100"
						aria-required="true"
						class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
						placeholder="Your name"
					/>
				</div>

				<!-- Email Field -->
				<div>
					<label for="contact-email" class="block text-sm font-semibold text-slate-700 mb-2">
						Email <span class="text-red-600" aria-label="required">*</span>
					</label>
					<input
						type="email"
						id="contact-email"
						bind:value={email}
						required
						disabled={isSubmitting}
						aria-required="true"
						class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
						placeholder="your@email.com"
					/>
				</div>

				<!-- Message Field -->
				<div>
					<label for="message" class="flex justify-between items-center text-sm font-semibold text-slate-700 mb-2">
						<span>Message <span class="text-red-600" aria-label="required">*</span></span>
						<span class="text-xs font-normal text-slate-500" aria-live="polite">
							{message.length}/1000
						</span>
					</label>
					<textarea
						id="message"
						bind:value={message}
						required
						disabled={isSubmitting}
						rows="5"
						maxlength="1000"
						aria-required="true"
						aria-describedby="message-hint"
						class="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none"
						placeholder="Tell me about your project..."
					></textarea>
					<p id="message-hint" class="text-xs text-slate-500 mt-1">
						Minimum 10 characters
					</p>
				</div>

				<!-- Submit Button -->
				<div>
					<button
						type="submit"
						disabled={isSubmitting}
						class="w-full px-8 py-4 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
					>
						{#if isSubmitting}
							<svg
								class="animate-spin h-5 w-5 text-white"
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
							Send Message
						{/if}
					</button>
				</div>

				<!-- Status Message -->
				{#if statusMessage}
					<div
						role={messageType === 'error' ? 'alert' : 'status'}
						aria-live="polite"
						class="p-4 rounded-lg {messageType === 'success'
							? 'bg-green-50 text-green-800 border border-green-200'
							: 'bg-red-50 text-red-800 border border-red-200'}"
					>
						{statusMessage}
					</div>
				{/if}
			</form>

			<!-- Direct Email Link -->
			<div class="mt-10 text-center">
				<p class="text-slate-600">
					Or email me directly at
					<a
						href="mailto:{contactEmail}"
						class="font-semibold text-slate-900 hover:underline"
					>
						{contactEmail}
					</a>
				</p>
			</div>
		</div>
	</div>
</section>
