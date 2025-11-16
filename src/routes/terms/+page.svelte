<script lang="ts">
	import siteConfigData from '$lib/data/site-config.json';
	import type { SiteConfig } from '$lib/types/data';

	const siteConfig = siteConfigData as SiteConfig;
	const lastUpdated = '2025-11-15';
</script>

<svelte:head>
	<title>Terms of Service – {siteConfig.name}</title>
	<meta
		name="description"
		content="Terms of Service for {siteConfig.name}. Learn about the terms and conditions for using this website."
	/>
	<link rel="canonical" href="{siteConfig.website}terms" />
</svelte:head>

<div class="bg-white py-20">
	<div class="container mx-auto max-w-4xl px-6">
		<!-- Header -->
		<div class="mb-12">
			<h1 class="mb-4 text-4xl font-bold text-gray-900">Terms of Service</h1>
			<p class="text-lg text-gray-600">Last Updated: {lastUpdated}</p>
		</div>

		<!-- Content -->
		<div class="prose prose-lg max-w-none">
			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Agreement to Terms</h2>
				<p class="text-gray-700">
					By accessing or using this website ({siteConfig.website}), you agree to be bound by these
					Terms of Service and all applicable laws and regulations. If you do not agree with any of
					these terms, you are prohibited from using or accessing this site.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Use License</h2>
				<p class="mb-4 text-gray-700">
					Permission is granted to temporarily access the materials (information, content, and
					downloadable resources) on this website for personal, non-commercial use only. This is the
					grant of a license, not a transfer of title, and under this license you may not:
				</p>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>Modify or copy the materials</li>
					<li>
						Use the materials for any commercial purpose or for any public display (commercial or
						non-commercial)
					</li>
					<li>
						Attempt to decompile or reverse engineer any software contained on this website
					</li>
					<li>Remove any copyright or other proprietary notations from the materials</li>
					<li>
						Transfer the materials to another person or "mirror" the materials on any other server
					</li>
				</ul>
				<p class="text-gray-700">
					This license shall automatically terminate if you violate any of these restrictions and may
					be terminated by {siteConfig.name} at any time.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Free Resources and Lead Magnets</h2>
				<p class="mb-4 text-gray-700">
					The lead magnet ("50 Agent-Ready Prompt & Workflow Templates") and any other free
					resources provided are for personal use only. By downloading these materials, you agree to:
				</p>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>Not redistribute, resell, or share the materials without written permission</li>
					<li>Not use the materials to create competing products or services</li>
					<li>Accept that materials are provided "as is" without warranties</li>
					<li>Understand that results may vary and are not guaranteed</li>
				</ul>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Email Communications</h2>
				<p class="mb-4 text-gray-700">
					By signing up for email communications, you agree to:
				</p>
				<ul class="mb-4 list-disc space-y-2 pl-6 text-gray-700">
					<li>Receive emails about AI systems, automation, and related topics</li>
					<li>Receive occasional promotional emails about products or services</li>
					<li>Provide a valid email address that you own and check regularly</li>
				</ul>
				<p class="text-gray-700">
					You may unsubscribe at any time by clicking the unsubscribe link in any email.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Disclaimer</h2>
				<p class="mb-4 text-gray-700">
					The materials on this website are provided on an "as is" basis. {siteConfig.name} makes no
					warranties, expressed or implied, and hereby disclaims and negates all other warranties including,
					without limitation, implied warranties or conditions of merchantability, fitness for a particular
					purpose, or non-infringement of intellectual property or other violation of rights.
				</p>
				<p class="text-gray-700">
					Further, {siteConfig.name} does not warrant or make any representations concerning the accuracy,
					likely results, or reliability of the use of the materials on its website or otherwise relating
					to such materials or on any sites linked to this site.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Professional Advice Disclaimer</h2>
				<p class="text-gray-700">
					The content on this website is for informational purposes only and should not be considered
					professional advice. Before implementing any systems, automation, or workflows discussed on
					this site, consult with qualified professionals in your specific situation. {siteConfig.name}
					is not liable for any decisions made based on information provided on this website.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Limitations of Liability</h2>
				<p class="text-gray-700">
					In no event shall {siteConfig.name} or its suppliers be liable for any damages (including,
					without limitation, damages for loss of data or profit, or due to business interruption)
					arising out of the use or inability to use the materials on this website, even if {siteConfig.name}
					or an authorized representative has been notified orally or in writing of the possibility of
					such damage.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Accuracy of Materials</h2>
				<p class="text-gray-700">
					The materials appearing on this website could include technical, typographical, or
					photographic errors. {siteConfig.name} does not warrant that any of the materials on its
					website are accurate, complete, or current. {siteConfig.name} may make changes to the materials
					contained on its website at any time without notice. However, {siteConfig.name} does not make
					any commitment to update the materials.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Links to Third-Party Sites</h2>
				<p class="mb-4 text-gray-700">
					This website may contain links to third-party websites or services that are not owned or
					controlled by {siteConfig.name}. {siteConfig.name} has no control over, and assumes no responsibility
					for, the content, privacy policies, or practices of any third-party websites or services.
				</p>
				<p class="text-gray-700">
					You acknowledge and agree that {siteConfig.name} shall not be responsible or liable, directly
					or indirectly, for any damage or loss caused or alleged to be caused by or in connection with
					use of or reliance on any such content, goods, or services available on or through any such
					websites or services.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">User-Generated Content</h2>
				<p class="mb-4 text-gray-700">
					If you submit any content (such as contact form messages, testimonials, or feedback), you
					grant {siteConfig.name} a non-exclusive, worldwide, royalty-free license to use, reproduce,
					and display such content for the purposes of operating and improving the website.
				</p>
				<p class="text-gray-700">
					You represent and warrant that you own or control all rights to the content you submit and
					that the content does not violate any third-party rights.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Prohibited Uses</h2>
				<p class="mb-4 text-gray-700">You may not use this website:</p>
				<ul class="list-disc space-y-2 pl-6 text-gray-700">
					<li>In any way that violates any applicable law or regulation</li>
					<li>
						To transmit any unsolicited or unauthorized advertising or promotional material
					</li>
					<li>
						To impersonate or attempt to impersonate {siteConfig.name} or any other person or entity
					</li>
					<li>
						To engage in any conduct that restricts or inhibits anyone's use or enjoyment of the
						website
					</li>
					<li>To introduce viruses, trojans, or other malicious code</li>
					<li>To attempt to gain unauthorized access to any systems or networks</li>
				</ul>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Intellectual Property</h2>
				<p class="mb-4 text-gray-700">
					All content on this website, including text, graphics, logos, images, and software, is the
					property of {siteConfig.name} or its content suppliers and is protected by copyright, trademark,
					and other intellectual property laws.
				</p>
				<p class="text-gray-700">
					The {siteConfig.name} name and logo are trademarks and may not be used without prior written
					permission.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Termination</h2>
				<p class="text-gray-700">
					{siteConfig.name} reserves the right to terminate your access to the website at any time, without
					notice, for conduct that violates these Terms of Service or is harmful to other users, the website,
					or third parties.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Governing Law</h2>
				<p class="text-gray-700">
					These Terms of Service shall be governed by and construed in accordance with the laws of the
					United States, without regard to its conflict of law provisions. Any legal action or
					proceeding arising under these terms will be brought exclusively in the courts located in
					the United States.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Changes to Terms</h2>
				<p class="text-gray-700">
					{siteConfig.name} reserves the right to revise these Terms of Service at any time without notice.
					By using this website, you are agreeing to be bound by the then-current version of these Terms
					of Service. Changes will be posted on this page with an updated "Last Updated" date.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Severability</h2>
				<p class="text-gray-700">
					If any provision of these Terms of Service is found to be invalid or unenforceable, the
					remaining provisions will remain in full force and effect.
				</p>
			</section>

			<section class="mb-8">
				<h2 class="mb-4 text-2xl font-bold text-gray-900">Contact Information</h2>
				<p class="mb-4 text-gray-700">
					If you have any questions about these Terms of Service, please contact:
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
