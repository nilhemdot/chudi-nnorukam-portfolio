<script lang="ts">
	import { browser } from '$app/environment';

	let mobileMenuOpen = $state(false);

	const navItems = [
		{ label: 'Home', href: '#hero' },
		{ label: 'About', href: '#about' },
		{ label: 'Experience', href: '#experience' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Get Templates', href: '#offer' },
		{ label: 'Contact', href: '#contact' }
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

<header class="sticky top-0 z-50 bg-white shadow-sm">
	<nav class="container mx-auto px-6 py-4" aria-label="Main navigation">
		<div class="flex items-center justify-between">
			<!-- Logo -->
			<a href="#hero" class="text-xl font-bold text-gray-900" onclick={(e) => smoothScroll(e, '#hero')}>
				Chudi Nnorukam
			</a>

			<!-- Desktop Navigation -->
			<ul class="hidden items-center gap-8 md:flex">
				{#each navItems as item}
					<li>
						<a
							href={item.href}
							class="text-gray-700 transition-colors hover:text-blue-600"
							onclick={(e) => smoothScroll(e, item.href)}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>

			<!-- Mobile Menu Button -->
			<button
				type="button"
				class="md:hidden"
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
			<ul class="mt-4 flex flex-col gap-4 border-t border-gray-200 pt-4 md:hidden">
				{#each navItems as item}
					<li>
						<a
							href={item.href}
							class="block text-gray-700 transition-colors hover:text-blue-600"
							onclick={(e) => smoothScroll(e, item.href)}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	</nav>
</header>
