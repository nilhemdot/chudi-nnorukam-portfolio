<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import UseCases from '$lib/components/UseCases.svelte';
	import Benefits from '$lib/components/Benefits.svelte';
	import Offer from '$lib/components/Offer.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import ConversionPanel from '$lib/components/ConversionPanel.svelte';

	import type { SiteConfig, Copy, Projects as ProjectsType, Experience as ExperienceType } from '$lib/types/data';

	// Import data with type assertions
	import siteConfigData from '$lib/data/site-config.json';
	import copyJsonData from '$lib/data/copy.json';
	import projectsJsonData from '$lib/data/projects.json';
	import experienceJsonData from '$lib/data/experience.json';

	const siteConfig = siteConfigData as SiteConfig;
	const copyData = copyJsonData as Copy;
	const projectsData = projectsJsonData as ProjectsType;
	const experienceData = experienceJsonData as ExperienceType;

	// Receive form action data (errors/success) from the server
	let { form } = $props();
</script>

<svelte:head>
	<title>{siteConfig.name} – {siteConfig.title}</title>
	<meta name="description" content={siteConfig.tagline} />
	<meta
		name="keywords"
		content="AI systems architect, prompt engineering, agent-based systems, Claude Code, n8n workflows, micro-SaaS, automation"
	/>

	<!-- Google Site Verification -->
	<meta name="google-site-verification" content="nZW4GhD0aYvN4wHNlyfcA1umv8gdP26ol7Rk9yG8ZjU" />

	<!-- Open Graph -->
	<meta property="og:title" content="{siteConfig.name} – {siteConfig.title}" />
	<meta property="og:description" content={siteConfig.tagline} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteConfig.website} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{siteConfig.name} – {siteConfig.title}" />
	<meta name="twitter:description" content={siteConfig.tagline} />

	<!-- Canonical -->
	<link rel="canonical" href={siteConfig.website} />

	<!-- JSON-LD Structured Data -->
	{@html `<script type="application/ld+json">
	{
		"@context": "https://schema.org",
		"@type": "Person",
		"name": "${siteConfig.name}",
		"jobTitle": "${siteConfig.title}",
		"url": "${siteConfig.website}",
		"sameAs": [
			"${siteConfig.social.github}",
			"${siteConfig.social.linkedin}",
			"${siteConfig.social.x}"
		],
		"description": "${siteConfig.tagline}"
	}
	</script>`}

	{@html `<script type="application/ld+json">
	{
		"@context": "https://schema.org",
		"@type": "WebSite",
		"name": "${siteConfig.name}",
		"url": "${siteConfig.website}",
		"description": "${siteConfig.tagline}"
	}
	</script>`}
</svelte:head>

<div id="hero">
	<Hero copy={copyData.hero} />
</div>
<About config={siteConfig} stats={projectsData.stats} />
<Experience timeline={experienceData.timeline} />
<Projects projects={projectsData.projects} />
<UseCases />
<Benefits benefits={copyData.benefits} />
<Offer leadMagnet={siteConfig.leadMagnet} {form} />
<Contact email={siteConfig.email} {form} />
<ConversionPanel {form} />
