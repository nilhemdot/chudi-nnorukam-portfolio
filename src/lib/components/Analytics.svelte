<script context="module" lang="ts">
	// Extend Window interface for TypeScript
	declare global {
		interface Window {
			dataLayer: Array<Record<string, unknown>>;
		}
	}

	/**
	 * Push event to Google Tag Manager dataLayer
	 */
	export function trackEvent(
		event: string,
		params?: Record<string, string | number | boolean>
	): void {
		if (typeof window === 'undefined') return;

		// Initialize dataLayer if it doesn't exist
		if (!window.dataLayer) {
			window.dataLayer = [];
		}

		window.dataLayer.push({
			event,
			...params
		});
	}

	/**
	 * Track signup form submission
	 */
	export function trackSignup(email: string): void {
		trackEvent('signup_form_submit', {
			form_type: 'lead_magnet',
			conversion_value: 10 // Estimated lead value
		});
	}

	/**
	 * Track contact form submission
	 */
	export function trackContact(): void {
		trackEvent('contact_form_submit', {
			form_type: 'contact',
			conversion_value: 5
		});
	}
</script>

<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';

	// GTM ID from environment (use placeholder for development)
	const GTM_ID = import.meta.env.PUBLIC_GTM_ID || 'GTM-XXXXXXX';

	/**
	 * Track scroll depth
	 */
	function trackScrollDepth() {
		if (!browser) return;

		let scrollPercents = [25, 50, 75, 100];
		let triggered: Record<number, boolean> = {};

		const handleScroll = () => {
			const scrollTop = window.scrollY;
			const docHeight = document.documentElement.scrollHeight - window.innerHeight;
			const scrollPercent = Math.round((scrollTop / docHeight) * 100);

			scrollPercents.forEach((percent) => {
				if (scrollPercent >= percent && !triggered[percent]) {
					triggered[percent] = true;
					trackEvent('scroll', {
						percent,
						depth: `${percent}%`
					});
				}
			});
		};

		window.addEventListener('scroll', handleScroll, { passive: true });

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}

	onMount(() => {
		if (!browser) return;

		// Track page view
		trackEvent('page_view', {
			page_title: document.title,
			page_location: window.location.href
		});

		// Set up scroll tracking
		const cleanup = trackScrollDepth();

		return cleanup;
	});
</script>

<svelte:head>
	{#if GTM_ID && GTM_ID !== 'GTM-XXXXXXX'}
		<!-- Google Tag Manager -->
		{@html `
		<script>
			(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
			new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
			j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
			'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
			})(window,document,'script','dataLayer','${GTM_ID}');
		</script>
		`}
	{/if}
</svelte:head>

{#if browser && GTM_ID && GTM_ID !== 'GTM-XXXXXXX'}
	<!-- Google Tag Manager (noscript) -->
	<noscript>
		<iframe
			src="https://www.googletagmanager.com/ns.html?id={GTM_ID}"
			height="0"
			width="0"
			style="display:none;visibility:hidden"
			title="Google Tag Manager"
		></iframe>
	</noscript>
{/if}
