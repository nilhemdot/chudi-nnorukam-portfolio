<script lang="ts">
	import type { SiteConfig } from '$lib/types/data';
	import { enhance } from '$app/forms';
	import { trackContact } from './Analytics.svelte';

	// Local type for contact form action result
	interface ContactFormResult {
		success?: boolean;
		message?: string;
		data?: {
			name?: string;
			email?: string;
			subject?: string;
			message?: string;
		};
		errors?: {
			name?: string[];
			email?: string[];
			subject?: string[];
			message?: string[];
		};
	}

	interface ContactProps {
		email: SiteConfig['email'];
		form: ContactFormResult | null;
	}

	let { email: contactEmail, form }: ContactProps = $props();

	let isSubmitting = $state(false);
	let showSuccess = $state(false);

	// Reset success state when form changes to allow resubmission
	$effect(() => {
		if (form?.success) {
			showSuccess = true;
			trackContact();
		}
	});

	function resetForm() {
		showSuccess = false;
	}
</script>

<section id="contact" class="bg-[#0A0F1C] py-24 text-white">
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-6xl">
			<div class="grid gap-16 md:grid-cols-2">
				<!-- Left Column: Contact Info -->
				<div>
					<h2 class="mb-12 text-4xl font-bold">Contact Me</h2>

					<div class="space-y-8">
						<!-- Email -->
						<div class="flex items-start gap-4">
							<div class="rounded-lg bg-gray-800/50 p-3 text-[#FFA500]">
								<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									></path>
								</svg>
							</div>
							<div>
								<p class="mb-1 text-sm text-gray-400">Email</p>
								<a
									href="mailto:{contactEmail}"
									class="text-lg font-medium transition-colors hover:text-[#FFA500]"
								>
									{contactEmail}
								</a>
							</div>
						</div>

						<!-- Location -->
						<div class="flex items-start gap-4">
							<div class="rounded-lg bg-gray-800/50 p-3 text-[#FFA500]">
								<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
									></path>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
									></path>
								</svg>
							</div>
							<div>
								<p class="mb-1 text-sm text-gray-400">Location</p>
								<p class="text-lg font-medium">San Francisco, CA</p>
							</div>
						</div>

						<!-- LinkedIn Button -->
						<div class="pt-8">
							<a
								href="https://linkedin.com/in/chudi-nnorukam-b91203143/"
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#0A66C2] px-6 py-4 font-semibold text-white transition-colors hover:bg-[#004182] md:w-auto"
							>
								<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
									<path
										d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
									/>
								</svg>
								Connect on LinkedIn
							</a>
						</div>
					</div>
				</div>

				<!-- Right Column: Form -->
				<div>
					{#if showSuccess}
						<div
							class="rounded-lg border border-green-900 bg-green-900/20 p-8 text-center text-green-400"
						>
							<div class="mb-4 text-4xl">✓</div>
							<h3 class="mb-2 text-xl font-bold text-white">Message Sent!</h3>
							<p class="text-green-200">I'll get back to you soon.</p>
							<button
								type="button"
								onclick={resetForm}
								class="mt-6 text-sm text-green-400 underline hover:text-white"
							>
								Send another message
							</button>
						</div>
					{:else}
						<form
							method="POST"
							action="?/contact"
							use:enhance={() => {
								isSubmitting = true;
								return async ({ update }) => {
									await update();
									isSubmitting = false;
								};
							}}
							class="space-y-4"
						>
							<!-- Name Field -->
							<div>
								<input
									type="text"
									id="name"
									name="name"
									required
									disabled={isSubmitting}
									value={form?.data?.name ?? ''}
									class="w-full rounded-lg border {form?.errors?.name
										? 'border-red-500'
										: 'border-gray-700'} bg-transparent px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-[#FFA500] focus:outline-none focus:ring-1 focus:ring-[#FFA500]"
									placeholder="Name"
								/>
								{#if form?.errors?.name}
									<p class="mt-1 text-xs text-red-400">{form.errors.name[0]}</p>
								{/if}
							</div>

							<!-- Email Field -->
							<div>
								<input
									type="email"
									id="contact-email"
									name="email"
									required
									disabled={isSubmitting}
									value={form?.data?.email ?? ''}
									class="w-full rounded-lg border {form?.errors?.email
										? 'border-red-500'
										: 'border-gray-700'} bg-transparent px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-[#FFA500] focus:outline-none focus:ring-1 focus:ring-[#FFA500]"
									placeholder="Email"
								/>
								{#if form?.errors?.email}
									<p class="mt-1 text-xs text-red-400">{form.errors.email[0]}</p>
								{/if}
							</div>

							<!-- Subject Field -->
							<div>
								<input
									type="text"
									id="subject"
									name="subject"
									disabled={isSubmitting}
									value={form?.data?.subject ?? ''}
									class="w-full rounded-lg border border-gray-700 bg-transparent px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-[#FFA500] focus:outline-none focus:ring-1 focus:ring-[#FFA500]"
									placeholder="Subject (optional)"
								/>
							</div>

							<!-- Message Field -->
							<div>
								<textarea
									id="message"
									name="message"
									required
									disabled={isSubmitting}
									rows="5"
									class="w-full resize-none rounded-lg border {form?.errors?.message
										? 'border-red-500'
										: 'border-gray-700'} bg-transparent px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-[#FFA500] focus:outline-none focus:ring-1 focus:ring-[#FFA500]"
									placeholder="Message">{form?.data?.message ?? ''}</textarea
								>
								{#if form?.errors?.message}
									<p class="mt-1 text-xs text-red-400">{form.errors.message[0]}</p>
								{/if}
							</div>

							<!-- Submit Button -->
							<button
								type="submit"
								disabled={isSubmitting}
								class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFA500] px-8 py-4 font-bold text-black transition-colors hover:bg-[#FFB733] disabled:cursor-not-allowed disabled:opacity-50"
							>
								{#if isSubmitting}
									<svg
										class="h-5 w-5 animate-spin text-black"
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

							<!-- Error Message -->
							{#if form?.message && !form?.success}
								<div class="mt-4 rounded-lg border border-red-900 bg-red-900/20 p-4 text-red-400">
									{form.message}
								</div>
							{/if}
						</form>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
