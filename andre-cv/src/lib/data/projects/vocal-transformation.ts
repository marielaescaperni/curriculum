import type { Project } from '$lib/types/project';

export const vocalTransformation: Project = {
	slug: 'vocal-transformation',
	title: 'Vocal Transformation',
	headline: 'Developing and maintaining a live learning website through front-end implementation.',
	subtitle: 'Front-End Development',
	period: '2026',
	frontEndFocused: true,
	description:
		'Implemented and maintained front-end features for a live education and mentorship website, including workshop navigation, CMS content, signup and contact integrations.',
	tags: ['Front-End Development', 'SvelteKit', 'Strapi', 'Klaviyo', 'Web Accessibility'],
	thumbnail: '/projects/vocal-transformation/preview.webp',
	heroMedia: '/projects/vocal-transformation/vt-home.webp',
	meta: {
		role: 'Front-End Developer',
		company: 'Vocal Transformation',
		period: '2026',
		capabilities: ['Front-End Development', 'SvelteKit', 'Content Management', 'Marketing Integrations']
	},
	context:
		'Vocal Transformation offers workshops, courses and mentorship through a content-driven website. Its team needed to maintain pages, edit workshop information and manage sign-up experiences without relying on developer intervention for every content change.',
	challenge:
		'Implement reliable website features and make workshop information editable while preserving the existing visual design.',
	designGoal:
		'Make the website easier to maintain for the team and clearer to navigate for prospective students.',
	ownership: [
		'Front-end implementation',
		'Responsive interface implementation',
		'CMS integration',
		'Form and email integration',
		'Quality assurance'
	],
	constraints: [
		'Changes needed to work within an existing SvelteKit and Strapi architecture.',
		'Workshop information had to be independently editable for each workshop.',
		'Existing content and the visual identity needed to remain intact.'
	],
	evidence: [
		'Implemented workshop link behavior so informational links led to the workshop details while booking actions went to checkout.',
		'Connected mentorship registration to the dedicated Klaviyo list.',
		'Resolved contact-form email delivery and improved content-editing controls.'
	],
	decisions: [
		{
			title: 'Implement workshop navigation and booking links',
			description:
				'Updated workshop navigation so More Info opened the workshop page while the booking action continued to checkout.',
			rationale:
				'Visitors should be able to understand an offer before deciding to purchase.'
		},
		{
			title: 'Implement CMS-editable workshop details',
			description:
				'Made the contact section editable on a per-workshop basis, including its content and call to action.',
			rationale:
				'Individual workshops have different communication needs, and routine changes should not require code changes.'
		},
		{
			title: 'Integrate sign-up and support workflows',
			description:
				'Connected mentorship submissions to Klaviyo and corrected contact-form email delivery.',
			rationale:
				'Reliable handoffs are essential for prospective students and the team responding to inquiries.'
		}
	],
	solution: {
		title: 'Clearer workshop journeys and more flexible content',
		description:
			'Iterative improvements to the live website connected visitor-facing interactions with CMS editing and marketing workflows.',
		highlights: [
			'Workshop information and booking links now have distinct destinations.',
			'Per-workshop contact information and CTAs can be edited through the CMS.',
			'Mentorship registration connects with the intended email list.'
		],
		media: ['/projects/vocal-transformation/vt-membershi.webp']
	},
	evidenceMedia: ['/projects/vocal-transformation/vt-strapi-workshop.png'],
	impact: [
		'Delivered approved improvements across navigation, content management and form integrations.',
		'Reduced the need for developer involvement in routine workshop contact updates.',
		'Improved reliability of mentorship signup and contact workflows.'
	],
	reflection: [
		'Explore implementation options for future course discovery and checkout improvements.'
	],
	seo: {
		title: 'Vocal Transformation Website Case Study | Mariela Escalante',
		description:
			'Front-end development with SvelteKit for Vocal Transformation, including workshop features, content management and marketing integrations.'
	},
	details: {
		overview:
			'Front-end development for the Vocal Transformation website, following its established design.',
		challenge:
			'Implement updates to visitor-facing functionality and give editors greater control over content within the existing website architecture.',
		process: [
			'Implemented the required workshop link behavior.',
			'Implemented CMS-editable contact information and CTAs for individual workshops.',
			'Connected mentorship registrations to Klaviyo.',
			'Fixed the website contact form email delivery and refined media presentation.'
		],
		results: [
			'Completed approved website enhancements for the live experience.',
			'Made workshop contact content independently editable.',
			'Improved reliability of signup and inquiry flows.'
		],
		metrics: [],
		tools: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Strapi', 'Klaviyo', 'Vimeo'],
		gallery: ['/projects/vocal-transformation/vt-membershi.webp', '/projects/vocal-transformation/vt-strapi-workshop.png']
	}
};
