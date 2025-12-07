<script lang="ts">
	import { browser } from '$app/environment';

	let mobileMenuOpen = $state(false);

	const navItems = [
		// { label: 'Home', href: '#hero' }, // Usually logo is home
	];

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}

	function smoothScroll(event: MouseEvent, href: string) {
		event.preventDefault();
		closeMobileMenu();

		if (!browser) return;

		const targetId = href.replace('#', '');
		const targetElement = document.getElementById(targetId);

		if (targetElement) {
			targetElement.scrollIntoView({
				behavior: 'smooth',
				block: 'start'
			});

			// Update URL without scrolling
			window.history.pushState(null, '', href);
		}
	}
</script>

<header class="absolute top-0 z-50 w-full bg-transparent">
	<nav class="container mx-auto px-6 py-6" aria-label="Main navigation">
		<div class="flex items-center justify-between">
			<!-- Logo -->
			<a
				href="#hero"
				class="text-xl font-bold text-white"
				onclick={(e) => smoothScroll(e, '#hero')}
			>
				Chudi Nnorukam
			</a>

			<!-- Desktop Navigation (Right aligned buttons) -->
			<div class="hidden items-center gap-6 md:flex">
				<a
					href="/login"
					class="text-sm font-medium text-gray-300 transition-colors hover:text-white"
				>
					Log in
				</a>
				<a
					href="#offer"
					class="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
					onclick={(e) => smoothScroll(e, '#offer')}
				>
					Get started
				</a>
			</div>

			<!-- Mobile Menu Button -->
			<button
				type="button"
				class="text-white md:hidden"
				aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={mobileMenuOpen}
				onclick={toggleMobileMenu}
			>
				<svg
					class="h-6 w-6"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					{#if mobileMenuOpen}
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						/>
					{:else}
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					{/if}
				</svg>
			</button>
		</div>

		<!-- Mobile Navigation -->
		{#if mobileMenuOpen}
			<div
				class="mt-4 flex flex-col gap-4 rounded-lg border border-gray-800 bg-slate-900/95 p-6 backdrop-blur-sm md:hidden"
			>
				<a
					href="/login"
					class="block text-center text-gray-300 hover:text-white"
					onclick={closeMobileMenu}
				>
					Log in
				</a>
				<a
					href="#offer"
					class="block w-full rounded-md bg-white px-5 py-2.5 text-center text-sm font-semibold text-slate-900 hover:bg-gray-100"
					onclick={(e) => smoothScroll(e, '#offer')}
				>
					Get started
				</a>
			</div>
		{/if}
	</nav>
</header>
