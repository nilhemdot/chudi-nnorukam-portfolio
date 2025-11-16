<script lang="ts">
	import siteConfigData from '$lib/data/site-config.json';
	import type { SiteConfig } from '$lib/types/data';

	const siteConfig = siteConfigData as SiteConfig;
	const lastUpdated = '2025-11-15';
</script>

<svelte:head>
	<title>Privacy Policy – {siteConfig.name}</title>
	<meta
		name="description"
		content="Privacy policy for {siteConfig.name}. Learn how we collect, use, and protect your personal information."
	/>
	<link rel="canonical" href="{siteConfig.website}privacy" />
</svelte:head>

<div class="bg-white py-20">
	<div class="container mx-auto max-w-4xl px-6">
		<!-- Header -->
		<div class="mb-12">
			<h1 class="mb-4 text-4xl font-bold text-gray-900">Privacy Policy</h1>
			<p class="text-lg text-gray-600">Last Updated: {lastUpdated}</p>
		</div>

		<!-- Content -->
		<div class="prose prose-lg max-w-none">
			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Introduction</h2>
				<p class="mb-4 text-gray-700">
					This Privacy Policy explains how {siteConfig.name} ("I", "me", "my") collects, uses, and
					protects your personal information when you visit this website or sign up for email
					communications.
				</p>
				<p class="text-gray-700">
					Your privacy matters. I'm committed to transparency about what data I collect and how I use
					it.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Information I Collect</h2>

				<h3 class="mb-3 text-xl font-semibold text-gray-800">Information You Provide</h3>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>
						<strong>Email Address:</strong> When you sign up for the lead magnet or newsletter
					</li>
					<li>
						<strong>Name:</strong> When you submit the contact form
					</li>
					<li>
						<strong>Message Content:</strong> Any messages you send through the contact form
					</li>
				</ul>

				<h3 class="mb-3 text-xl font-semibold text-gray-800">Information Collected Automatically</h3>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>
						<strong>Analytics Data:</strong> Page views, time on site, scroll depth, device type, browser,
						location (city/country level) via Google Tag Manager
					</li>
					<li>
						<strong>Technical Data:</strong> IP address, browser type, operating system, referral source
					</li>
				</ul>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">How I Use Your Information</h2>
				<ul class="list-disc space-y-2 pl-6 text-gray-700">
					<li>
						<strong>Email Communications:</strong> To send you the requested lead magnet and occasional
						emails about AI systems, automation, and related topics
					</li>
					<li>
						<strong>Contact Responses:</strong> To respond to your inquiries and provide support
					</li>
					<li>
						<strong>Analytics:</strong> To understand how visitors use the site and improve the user experience
					</li>
					<li>
						<strong>Service Improvements:</strong> To optimize content and features based on user behavior
					</li>
				</ul>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Third-Party Services</h2>
				<p class="mb-4 text-gray-700">
					I use the following third-party services to operate this website:
				</p>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>
						<strong>Supabase:</strong> Database hosting for email signups and contact form submissions
					</li>
					<li>
						<strong>Resend:</strong> Email delivery service for lead magnet delivery and contact form notifications
					</li>
					<li>
						<strong>Google Tag Manager:</strong> Analytics and conversion tracking
					</li>
					<li>
						<strong>Vercel:</strong> Website hosting and deployment
					</li>
					<li>
						<strong>Upstash Redis:</strong> Rate limiting to prevent spam
					</li>
				</ul>
				<p class="text-gray-700">
					Each service has its own privacy policy. I've chosen providers that prioritize data security
					and compliance.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Data Security</h2>
				<p class="mb-4 text-gray-700">
					I take reasonable precautions to protect your personal information:
				</p>
				<ul class="list-disc space-y-2 pl-6 text-gray-700">
					<li>All data transmitted over HTTPS (encrypted connections)</li>
					<li>Email addresses stored in secure, encrypted databases (Supabase)</li>
					<li>Rate limiting to prevent abuse and spam</li>
					<li>No payment information collected or stored</li>
					<li>Regular security audits of third-party services</li>
				</ul>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Your Rights</h2>
				<p class="mb-4 text-gray-700">You have the following rights regarding your personal data:</p>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>
						<strong>Access:</strong> Request a copy of the personal information I hold about you
					</li>
					<li>
						<strong>Correction:</strong> Request correction of inaccurate information
					</li>
					<li>
						<strong>Deletion:</strong> Request deletion of your personal information
					</li>
					<li>
						<strong>Unsubscribe:</strong> Opt out of email communications at any time via the unsubscribe
						link in every email
					</li>
					<li>
						<strong>Data Portability:</strong> Request your data in a portable format
					</li>
				</ul>
				<p class="text-gray-700">
					To exercise any of these rights, contact me at <a
						href="mailto:{siteConfig.email}"
						class="text-blue-600 hover:underline">{siteConfig.email}</a
					>.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Cookies and Tracking</h2>
				<p class="mb-4 text-gray-700">
					This website uses cookies and similar tracking technologies for analytics purposes. You can
					control cookies through your browser settings.
				</p>
				<ul class="list-disc space-y-2 pl-6 text-gray-700">
					<li>
						<strong>Essential Cookies:</strong> Required for basic site functionality
					</li>
					<li>
						<strong>Analytics Cookies:</strong> Google Tag Manager for usage analytics (can be disabled)
					</li>
				</ul>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Children's Privacy</h2>
				<p class="text-gray-700">
					This website is not intended for individuals under 18 years of age. I do not knowingly
					collect personal information from children. If you believe a child has provided personal
					information, please contact me immediately.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">International Data Transfers</h2>
				<p class="text-gray-700">
					Your information may be transferred to and stored on servers located in the United States
					and other countries. By using this website, you consent to such transfers. I ensure
					adequate safeguards are in place for international data transfers.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Changes to This Policy</h2>
				<p class="text-gray-700">
					I may update this Privacy Policy from time to time. Changes will be posted on this page
					with an updated "Last Updated" date. Significant changes will be communicated via email to
					subscribers.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Contact Me</h2>
				<p class="mb-4 text-gray-700">
					If you have questions about this Privacy Policy or how your data is handled, please contact:
				</p>
				<p class="text-gray-700">
					<strong>{siteConfig.name}</strong><br />
					Email: <a href="mailto:{siteConfig.email}" class="text-blue-600 hover:underline"
						>{siteConfig.email}</a
					><br />
					Website: <a href={siteConfig.website} class="text-blue-600 hover:underline"
						>{siteConfig.website}</a
					>
				</p>
			</section>
		</div>

		<!-- Back to Home -->
		<div class="mt-12 border-t border-gray-200 pt-8">
			<a
				href="/"
				class="inline-flex items-center text-blue-600 transition-colors hover:text-blue-700"
			>
				<svg
					class="mr-2 h-4 w-4"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M10 19l-7-7m0 0l7-7m-7 7h18"
					/>
				</svg>
				Back to Home
			</a>
		</div>
	</div>
</div>
