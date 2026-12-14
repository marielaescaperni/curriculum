import type { Project } from '$lib/types/project';

export const phreeli: Project = {
	slug: 'phreeli',
	title: 'Phreeli',
	headline: 'Building and shipping accessible telecom experiences through front-end development.',
	subtitle: 'Front-End Development · UX/UI Collaboration · CX Dev',
	period: '2025 — 2026',
	frontEndFocused: true,
	description:
		'Focused primarily on front-end development for accessible customer-facing telecom experiences, while contributing to UX/UI in collaboration with product and engineering.',
	tags: ['Front-End Development', 'Accessibility', 'UX/UI Collaboration', 'SvelteKit', 'Design QA'],
	proof: {
		value: 'WCAG + NVDA',
		label: 'Accessibility validation'
	},
	thumbnail: '/projects/phreeli/preview.webp',
	heroMedia: '/projects/phreeli/phreeli-1.png',
	meta: {
		role: 'Front-End Development · UX/UI Collaboration',
		company: 'CX Dev',
		product: 'Phreeli',
		period: '2025 — 2026',
		capabilities: ['Front-End Development', 'Accessibility', 'UX/UI Collaboration', 'SaaS', 'Design QA']
	},
	context:
		'Phreeli is a telecommunications product with customer-facing purchase, account and support experiences that needed to remain clear, responsive and accessible across complex telecom workflows.',
	challenge:
		'Implement complex telecom account and purchase flows as clear, responsive, accessible interfaces while supporting UX/UI refinements.',
	designGoal:
		'Deliver accessible, responsive telecom interfaces in production, working with UX/UI collaborators to maintain clear and trustworthy interactions.',
	ownership: [
		'Front-end development and implementation (primary focus)',
		'Responsive UI and reusable components',
		'Accessibility implementation',
		'UX/UI collaboration and feedback',
		'Design QA'
	],
	constraints: [
		'Complex telecom requirements had to remain understandable to customers.',
		'Accessibility requirements needed to be considered throughout design and implementation.',
		'Design decisions needed to map cleanly to production front-end behavior.'
	],
	evidence: [
		'Behavioral analysis using A/B testing, heatmaps, Hotjar and PostHog.',
		'Accessibility validation with a client-side QA specialist using NVDA.',
		'Keyboard navigation, focus states, ARIA, semantic structure and contrast were included in delivery.'
	],
	decisions: [
		{
			title: 'Treat accessibility as a delivery requirement',
			description:
				'Implemented accessibility patterns as part of the core purchase and support experiences rather than adding them at the end.',
			rationale:
				'Keeping accessibility inside the product workflow made design QA and implementation more consistent across states and interactions.'
		},
		{
			title: 'Bridge product decisions and implementation',
			description:
				'Collaborated on UX/UI and translated design requirements into responsive behavior, interaction states and reusable front-end patterns.',
			rationale:
				'This reduced the gap between intended UX behavior and the experience ultimately shipped.'
		},
		{
			title: 'Use behavioral evidence to guide iteration',
			description:
				'A/B testing, heatmaps, Hotjar and PostHog were used to identify friction in navigation, information architecture and conversion-related flows.',
			rationale:
				'Behavioral data helped ground design iterations in observed user behavior instead of relying only on assumptions.'
		}
	],
	solution: {
		title: 'Accessible experiences, carried through to production',
		description:
			'The primary contribution was production front-end development, integrating accessibility and collaborating on UX/UI to keep responsive behavior and interaction details aligned through delivery.',
		highlights: [
			'Purchase, account and support interfaces implemented around complex telecom requirements.',
			'Accessibility patterns implemented with keyboard, focus, ARIA, semantic and contrast considerations.',
			'Production UI built with SvelteKit, TypeScript and Tailwind CSS.'
		],
		media: ['/projects/phreeli/phreeli-2.png']
	},
	validation: {
		title: 'Accessibility validation in the delivery workflow',
		description:
			'Accessibility was reviewed with a client-side QA specialist with visual impairment using NVDA, alongside keyboard, focus, ARIA, semantic and contrast checks.',
		metrics: ['NVDA screen-reader review', 'Keyboard + focus validation', 'ARIA + semantic checks']
	},
	impact: [
		'Shipped production-ready purchase and support experiences.',
		'Embedded accessibility and design QA directly into product delivery.',
		'Connected UX decisions with production implementation using SvelteKit, TypeScript and Tailwind CSS.'
	],
	reflection: [],
	seo: {
		title: 'Phreeli Case Study | Mariela Escalante',
		description:
			'Front-end development, accessibility implementation and UX/UI collaboration for customer-facing telecom experiences at Phreeli.'
	},
	details: {
		overview:
			'Front-end development for accessible customer-facing telecommunications experiences, with UX/UI collaboration.',
		challenge:
			'Implement clear, responsive and accessible production interfaces for complex telecom requirements.',
		process: [
			'Collaborated with product and engineering on requirements, user flows and UX/UI refinements.',
			'Implemented accessible purchase and support experiences.',
			'Implemented responsive UI with SvelteKit, TypeScript and Tailwind CSS.',
			'Validated accessibility with NVDA, keyboard navigation, focus states, ARIA, semantic structure and contrast.',
			'Used Hotjar, PostHog, A/B testing and heatmaps to identify friction and inform iterations.'
		],
		results: [
			'Shipped production-ready customer experiences.',
			'Integrated accessibility and design QA into the delivery workflow.',
			'Created reusable implementation patterns across flows.'
		],
		metrics: [],
		tools: ['Figma', 'SvelteKit', 'TypeScript', 'Tailwind CSS', 'NVDA', 'Hotjar', 'PostHog'],
		gallery: ['/projects/phreeli/phreeli-2.png']
	}
};
