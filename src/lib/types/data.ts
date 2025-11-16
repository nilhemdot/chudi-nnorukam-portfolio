// TypeScript types for data layer

export interface SiteConfig {
	name: string;
	title: string;
	tagline: string;
	mission: string;
	uniqueEdge: string;
	email: string;
	website: string;
	social: {
		github: string;
		linkedin: string;
		x: string;
	};
	leadMagnet: {
		title: string;
		subtitle: string;
		description: string;
		downloadUrl: string;
	};
}

export interface SocialLink {
	platform: string;
	url: string;
	icon: string;
}

export interface SocialLinks {
	links: SocialLink[];
}

export interface TimelineItem {
	id: number;
	period: string;
	role: string;
	company: string;
	type: 'work' | 'education';
	description: string;
	highlights: string[];
}

export interface Experience {
	timeline: TimelineItem[];
}

export interface Project {
	id: number;
	name: string;
	category: string;
	tagline: string;
	description: string;
	tags: string[];
	featured: boolean;
	problem?: string;
	solution?: string;
	results?: string;
	techStack?: string[];
}

export interface Projects {
	projects: Project[];
	stats: {
		projects: string;
		automations: string;
		uptime: string;
	};
}

export interface SkillCategory {
	name: string;
	skills: string[];
}

export interface Skills {
	categories: SkillCategory[];
}

export interface Benefit {
	id: number;
	title: string;
	description: string;
	icon: string;
}

export interface Copy {
	hero: {
		headline: string;
		subheadline: string;
		cta: string;
	};
	benefits: Benefit[];
	voice: {
		tone: string;
		style: string;
		quote: string;
	};
}

export interface CoreValue {
	id: number;
	title: string;
	description: string;
}

export interface Values {
	coreValues: CoreValue[];
	mission: string[];
}
