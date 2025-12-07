<script lang="ts">
	import type { SiteConfig } from '$lib/types/data';
	import { enhance } from '$app/forms';
	import { trackSignup } from './Analytics.svelte';

	// Local type for signup form action result
	interface SignupFormResult {
		success?: boolean;
		message?: string;
		email?: string;
		errors?: {
			email?: string[];
		};
	}

	interface OfferProps {
		leadMagnet: SiteConfig['leadMagnet'];
		form: SignupFormResult | null;
	}

	let { leadMagnet, form }: OfferProps = $props();

	let isSubmitting = $state(false);
	let showPreview = $state(false);
	let showSuccess = $state(false);

	// Track successful signups
	$effect(() => {
		if (form?.success) {
			showSuccess = true;
			trackSignup('lead_magnet');
		}
	});

	function resetForm() {
		showSuccess = false;
	}
</script>

<section id="offer" class="bg-slate-900 py-20 text-white">
	<div class="container mx-auto px-6">
		<div class="mx-auto max-w-4xl text-center">
			<!-- Lead Magnet Title -->
			<h2 class="mb-4 text-4xl font-bold md:text-5xl">
				{leadMagnet.title}
			</h2>

			<!-- Subtitle -->
			<p class="mb-6 text-xl text-slate-300">
				{leadMagnet.subtitle}
			</p>

			<!-- Description -->
			<p class="mx-auto mb-6 max-w-2xl text-lg text-slate-400">
				{leadMagnet.description}
			</p>

			<!-- What's Inside Preview -->
			<div class="mb-8">
				<button
					type="button"
					onclick={() => (showPreview = !showPreview)}
					class="mx-auto flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
					aria-expanded={showPreview}
					aria-controls="template-preview"
				>
					<svg
						class="h-4 w-4 transition-transform {showPreview ? 'rotate-180' : ''}"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"
						></path>
					</svg>
					{showPreview ? 'Hide' : 'See'} what's inside
				</button>

				{#if showPreview}
					<div
						id="template-preview"
						class="mx-auto mt-4 max-w-2xl rounded-lg bg-slate-800 p-6 text-left"
					>
						<ul class="grid grid-cols-1 gap-3 text-sm text-slate-300 md:grid-cols-2">
							<li class="flex items-start gap-2">
								<span class="mt-0.5 text-green-400">✓</span>
								<span>Customer research prompts</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-0.5 text-green-400">✓</span>
								<span>Content generation workflows</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-0.5 text-green-400">✓</span>
								<span>Email automation templates</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-0.5 text-green-400">✓</span>
								<span>Social media scheduling</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-0.5 text-green-400">✓</span>
								<span>Lead qualification scripts</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-0.5 text-green-400">✓</span>
								<span>Analytics & reporting setups</span>
							</li>
						</ul>
					</div>
				{/if}
			</div>

			<!-- Email Signup Form -->
			{#if showSuccess}
				<div
					class="mx-auto max-w-md rounded-lg border border-green-900 bg-green-900/20 p-8 text-center text-green-400"
				>
					<div class="mb-4 text-4xl">✓</div>
					<h3 class="mb-2 text-xl font-bold text-white">Success!</h3>
					<p class="text-green-200">Check your email for the download link.</p>
					<button
						type="button"
						onclick={resetForm}
						class="mt-6 text-sm text-green-400 underline hover:text-white"
					>
						Sign up with a different email
					</button>
				</div>
			{:else}
				<form
					method="POST"
					action="?/signup"
					use:enhance={() => {
						isSubmitting = true;
						return async ({ update }) => {
							await update();
							isSubmitting = false;
						};
					}}
					class="mx-auto max-w-md"
				>
					<div class="flex flex-col gap-3 sm:flex-row">
						<label for="offer-email" class="sr-only">Email address</label>
						<input
							id="offer-email"
							type="email"
							name="email"
							placeholder="your@email.com"
							required
							disabled={isSubmitting}
							value={form?.email ?? ''}
							aria-required="true"
							aria-invalid={form?.errors?.email ? 'true' : undefined}
							aria-describedby={form?.errors?.email ? 'signup-error' : 'privacy-note'}
							class="flex-1 rounded-lg bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:opacity-50"
						/>
						<button
							type="submit"
							disabled={isSubmitting}
							class="flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
						>
							{#if isSubmitting}
								<svg
									class="h-5 w-5 animate-spin text-slate-900"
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

					<!-- Error Message -->
					{#if form?.errors?.email}
						<div
							id="signup-error"
							role="alert"
							class="mt-4 rounded-lg bg-red-900/50 p-3 text-red-200"
						>
							{form.errors.email[0]}
						</div>
					{:else if form?.message && !form?.success}
						<div role="alert" class="mt-4 rounded-lg bg-red-900/50 p-3 text-red-200">
							{form.message}
						</div>
					{/if}

					<!-- Delivery Confirmation -->
					{#if !form?.errors && !form?.message}
						<p class="mt-4 text-sm text-slate-400">✓ Instant delivery to your inbox</p>
					{/if}
				</form>
			{/if}

			<!-- Privacy Note -->
			<p id="privacy-note" class="mt-6 text-sm text-slate-500">
				No spam. Unsubscribe anytime.
				<a href="/privacy" class="underline transition-colors hover:text-slate-400">Privacy Policy</a
				>
			</p>
		</div>
	</div>
</section>
