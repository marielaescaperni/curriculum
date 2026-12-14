export const experience = [
	{
		company: 'CX Dev',
		role: 'UX/UI Engineer',
		period: 'Aug 2024 — Aug 2026',
		description:
			'Developed production front-end interfaces for SaaS products, with a primary focus on Phreeli’s implementation and accessibility, while contributing to UX/UI and collaborating with product and engineering.',
		cvBullets: [
			'Focused primarily on front-end implementation for Phreeli’s customer-facing telecom platform using SvelteKit, TypeScript, and Tailwind CSS, collaborating with product and engineering on UX/UI.',
			'Implemented accessible Phreeli purchase and support flows aligned with A11y and WCAG requirements, including NVDA screen-reader support, keyboard navigation, focus states, ARIA, semantic structure, and contrast; validated accessibility with a client-side QA specialist with visual impairment.',
			'Contributed to the UX/UI of AI-powered back-office support and funneling experiences that routed customer contacts to the appropriate business areas, making automated interactions clear and approachable for users.',
			'Used A/B testing, heatmaps, Hotjar, and PostHog to identify friction and support UX/UI and front-end iterations on navigation and conversion-critical flows.',
			'Used Figma Make, Cursor, Gemini, and Claude in collaboration, documentation, prototyping, and design-to-code workflows. Designed user flows and interfaces for Lot Vault.'
		],
		projects: [
			{
				name: 'Phreeli',
				role: 'Front-End Development · UX/UI Collaboration',
				period: '2025 — 2026',
				url: 'https://www.phreeli.com/',
				description:
					'Implemented and shipped accessible telecom interfaces, contributing to UX/UI in collaboration with product and engineering.'
			},
			{
				name: 'Lot Vault — Cecilian Partners',
				role: 'UX/UI Designer',
				period: 'Aug 2024 — Mar 2025',
				url: 'https://www.cecilianpartners.com/products/lot-vault',
				description:
					'Designed user flows and interfaces for a real-estate SaaS platform, translating complex business requirements into clear and scalable experiences.'
			}
		]
	},
	{
		company: 'Freelance',
		role: 'Senior UX/UI Designer',
		period: 'Oct 2023 — Aug 2024',
		description:
			'Designed end-to-end SaaS and digital product experiences from discovery and information architecture through scalable design systems and production-ready UI.',
		cvBullets: [
			'Designed end-to-end experiences for SaaS, digital products, and complex software solutions from discovery and information architecture through final UI delivery.',
			'Created user flows, wireframes, prototypes, responsive interfaces, and scalable design systems aligned with business and user needs.',
			'Led UX/UI initiatives for clients and partnered with developers to improve usability, consistency, and implementation quality.'
		]
	},
	{
		company: 'Intraway',
		role: 'UX/UI Designer',
		period: 'Mar 2022 — Oct 2023',
		description:
			'Designed complex enterprise products and workflows, including Symphonica and Telecom Open API, with a focus on simplifying technical experiences for nontechnical users.',
		cvBullets: [
			'Led redesign and usability improvements for complex enterprise software, including Symphonica, simplifying workflows and strengthening interface consistency.',
			'Designed the end-to-end UX for Telecom Open API, translating complex JSON and API workflows into a visual, no-code experience for nontechnical users and helping open the product to new markets.',
			'Validated the Telecom Open API flow in a 200-person cross-office challenge; a nontechnical legal professional completed the connector-testing flow successfully in 2.5 minutes versus the previous 20–30 minute average.',
			'Created the frontend interface layer for handoff to engineering using SvelteKit, JavaScript, and TypeScript, and used Hotjar, PostHog, A/B testing, and heatmaps to inform UX iterations.'
		]
	},
	{
		company: 'inConcert',
		role: 'UX/UI Designer',
		period: 'Mar 2020 — Mar 2022',
		description:
			'Designed native Android and responsive web experiences for the Omnichannel Contact Center, including customer-service workflows, chatbot and agent-assistance experiences.',
		cvBullets: [
			'Designed the UX/UI for the native Android application within the Omnichannel Contact Center (OCC), following OCC’s custom visual system and mobile usability principles, with Figma for interface design and TypeScript/Visual Studio in the implementation workflow.',
			'Designed the responsive OCC web application with the same core functionality adapted for web, including landing-page creation and publishing capabilities not available in the Android experience.',
			'Designed AI-assisted chatbot and agent-assistance experiences to support customer-service workflows and make automated interactions clear and usable for agents and end users.',
			'Conducted interviews, surveys, and usability testing, translating findings into user flows, wireframes, prototypes, and enterprise software interfaces in collaboration with product and engineering.'
		]
	},
	{
		company: 'Publicis Impetu',
		role: 'UX/UI Designer',
		period: 'Oct 2019 — Mar 2020',
		description:
			'Worked across UX/UI, web layout, content management and digital asset production for brands including FIAT, Nestlé, Movistar, L’Oréal, Tienda Inglesa and Sarubbi.',
		cvBullets: [
			'Designed and laid out websites, landing pages, campaign interfaces, and digital experiences for brands including FIAT, Nestlé, Movistar, L’Oréal, Tienda Inglesa, and Sarubbi.',
			'Managed and updated website content, adapting layouts and content to campaign and brand requirements while maintaining visual consistency.',
			'Edited and prepared visual resources for web and social channels in collaboration with creative and multidisciplinary teams.'
		]
	},
	{
		company: 'N Shoke',
		role: 'Junior UX/UI Designer',
		period: 'Sep 2018 — Oct 2019',
		description:
			'Designed interfaces, branding and digital campaign experiences for multiple clients.',
		cvBullets: [
			'Designed UX/UI solutions, branding materials, marketing assets, and advertising campaign experiences for multiple clients.',
			'Created wireframes, interface concepts, visual assets, and responsive digital designs based on client and business requirements.',
			'Collaborated with creative and development teams to translate concepts into clear and consistent digital experiences.'
		]
	},
	{
		company: 'Sitven',
		role: 'Front-End Developer',
		period: 'Mar 2017 — Sep 2018',
		description:
			'Developed and maintained responsive interfaces for internal platforms using HTML, CSS and JavaScript.',
		cvBullets: [
			'Developed and maintained responsive interfaces for internal platforms using HTML, CSS, and JavaScript.',
			'Improved UI consistency and usability while implementing features and maintaining existing front-end code.'
		]
	}
];


// Include project-based work in the CV without changing the employment timeline.
export const cvExperience = [
	{
		company: 'Vocal Transformation',
		role: 'Front-End Developer',
		period: '2026',
		description:
			'Developed and maintained the existing SvelteKit website, implementing responsive interfaces, CMS integrations, and marketing and contact forms.',
		cvBullets: [
			'Built and maintained responsive SvelteKit interfaces with TypeScript and Tailwind CSS.',
			'Integrated Strapi, Klaviyo and contact forms; implemented workshop navigation and editable content.'
		]
	},
	...experience
];
