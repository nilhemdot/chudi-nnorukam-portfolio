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

			<!-- LinkedIn Contact Button -->
			<div class="mt-10 flex justify-center">
				<a
					href="https://linkedin.com/in/chudi-nnorukam-b91203143/"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-3 px-6 py-3 bg-[#0A66C2] text-white font-semibold rounded-lg hover:bg-[#004182] transition-colors shadow-md hover:shadow-lg"
				>
					<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
					</svg>
					Contact me on LinkedIn
				</a>
			</div>
		</div>
	</div>
</section>
