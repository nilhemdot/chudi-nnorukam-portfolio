<script lang="ts">
	import { page } from '$app/stores';

	const navLinks = [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/#about' },
		{ label: 'Projects', href: '/#projects' },
		{ label: 'Get Templates', href: '/#offer' },
		{ label: 'Contact', href: '/#contact' }
	];
</script>

<svelte:head>
	<title>Page Not Found – Chudi Nnorukam</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
	<div class="container mx-auto px-6 py-20 text-center">
		<!-- Error Code -->
		<div class="mb-8">
			<h1 class="text-9xl font-bold text-gray-300">404</h1>
		</div>

		<!-- Error Message -->
		<div class="mb-12 max-w-2xl mx-auto">
			<h2 class="mb-4 text-3xl font-bold text-gray-900">Page Not Found</h2>
			<p class="text-lg text-gray-600">
				The page you're looking for doesn't exist or has been moved.
			</p>
			{#if $page.error}
				<p class="mt-2 text-sm text-gray-500">
					Error: {$page.error.message}
				</p>
			{/if}
		</div>

		<!-- Navigation Links -->
		<div class="mb-12">
			<p class="mb-6 text-gray-700">Try one of these instead:</p>
			<div class="flex flex-wrap justify-center gap-4">
				{#each navLinks as link}
					<a
						href={link.href}
						class="rounded-lg bg-white px-6 py-3 font-medium text-gray-900 shadow-sm transition-all hover:shadow-md hover:bg-blue-50"
					>
						{link.label}
					</a>
				{/each}
			</div>
		</div>

		<!-- Helpful Message -->
		<div class="mx-auto max-w-md rounded-lg bg-white p-6 shadow-sm">
			<h3 class="mb-3 text-lg font-semibold text-gray-900">Looking for something specific?</h3>
			<p class="mb-4 text-gray-600">
				If you followed a broken link or believe this is an error, please let me know.
			</p>
			<a
				href="/#contact"
				class="inline-block rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
			>
				Report This Issue
			</a>
		</div>

		<!-- Footer Link -->
		<div class="mt-12">
			<a href="/" class="text-blue-600 hover:underline">
				← Back to Home
			</a>
		</div>
	</div>
</div>
