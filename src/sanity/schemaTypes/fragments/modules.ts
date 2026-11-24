import { defineField } from 'sanity'

export default ({ of = [] }: { of?: Array<{ type: string }> } = {}) =>
	defineField({
		name: 'modules',
		type: 'array',
		of: [
			{ type: 'accordion-list' },
			{ type: 'blog-index' },
			{ type: 'blog-post-list' },
			{ type: 'breadcrumbs' },
			{ type: 'callout' },
			{ type: 'card-list' },
			{ type: 'custom-html' },
			{ type: 'form-module' },
			{ type: 'hero.cover' },
			{ type: 'hero.split' },
			{ type: 'image-gallery' },
			{ type: 'logo-list' },
			{ type: 'person-list' },
			{ type: 'prose' },
			{ type: 'quote-list' },
			{ type: 'search-module' },
			{ type: 'stat-list' },
			{ type: 'step-list' },
			{ type: 'tabbed-content' },
			{ type: 'feature-split' },
			{ type: 'hero.carousel' },
			{ type: 'menu-showcase' },
			{ type: 'promo-cards' },
			{ type: 'store-finder' },
			{ type: 'ticker' },
			...of,
		],
		options: {
			insertMenu: {
				filter: true,
				views: [
					{
						name: 'grid',
						previewImageUrl: (module) => `/module-thumbnails/${module}.webp`,
					},
					{ name: 'list' },
				],
				groups: [
					{
						name: "captain jay's",
						of: [
							'hero.carousel',
							'ticker',
							'menu-showcase',
							'feature-split',
							'store-finder',
							'promo-cards',
							'blog-post-list',
						],
					},
					{
						name: 'content',
						of: [
							'accordion-list',
							'callout',
							'card-list',
							'form-module',
							'hero.cover',
							'hero.split',
							'image-gallery',
							'logo-list',
							'person-list',
							'prose',
							'quote-list',
							'stat-list',
							'step-list',
							'tabbed-content',
						],
					},
					{
						name: 'utility',
						of: ['breadcrumbs', 'custom-html', 'form-module', 'search-module'],
					},
					{
						name: 'blog',
						of: ['blog-index', 'blog-post-content', 'blog-post-list'],
					},
				],
			},
		},
	})
