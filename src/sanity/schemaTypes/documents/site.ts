import { defineField, defineType } from 'sanity'

export default defineType({
	name: 'site',
	title: 'Site',
	type: 'document',
	groups: [
		{ name: 'branding', default: true },
		{ name: 'navigation' },
		{ name: 'business', title: 'Business & SEO' },
		{ name: 'info' },
	],
	fields: [
		defineField({
			name: 'title',
			type: 'string',
			validation: (Rule) => Rule.required(),
			group: 'branding',
		}),
		defineField({
			name: 'logo',
			type: 'logo',
			group: 'branding',
		}),
		defineField({
			name: 'ogimage',
			title: 'OpenGraph image (global)',
			description: 'Used for social sharing previews',
			type: 'image',
			options: {
				hotspot: true,
			},
			group: 'branding',
		}),
		defineField({
			name: 'announcement',
			type: 'reference',
			to: [{ type: 'announcement' }],
			group: 'navigation',
		}),
		defineField({
			name: 'header',
			type: 'reference',
			to: [{ type: 'navigation' }],
			group: 'navigation',
		}),
		defineField({
			name: 'ctas',
			title: 'Call-to-actions',
			type: 'array',
			of: [{ type: 'cta' }],
			group: 'navigation',
		}),
		defineField({
			name: 'footer',
			type: 'reference',
			to: [{ type: 'navigation' }],
			group: 'navigation',
		}),
		defineField({
			name: 'bottom',
			type: 'reference',
			to: [{ type: 'navigation' }],
			group: 'navigation',
		}),
		defineField({
			name: 'social',
			type: 'reference',
			to: [{ type: 'navigation' }],
			group: 'navigation',
		}),
		defineField({
			name: 'tagline',
			type: 'string',
			description: 'Short brand line used in the footer and search results, e.g. "YOU BUY, WE FRY®"',
			group: 'business',
		}),
		defineField({
			name: 'description',
			type: 'text',
			rows: 3,
			description: 'Default meta description for pages without their own (max ~160 characters)',
			group: 'business',
		}),
		defineField({
			name: 'business',
			type: 'object',
			description: 'Used in Google structured data (Organization) and the footer',
			options: { columns: 2 },
			group: 'business',
			fields: [
				defineField({ name: 'legalName', type: 'string', initialValue: "Captain Jay's Fish & Chicken" }),
				defineField({ name: 'foundingYear', type: 'string', initialValue: '2003' }),
				defineField({ name: 'phone', type: 'string' }),
				defineField({ name: 'email', type: 'string' }),
				defineField({ name: 'address', type: 'string', description: 'HQ / mailing address' }),
				defineField({ name: 'priceRange', type: 'string', initialValue: '$' }),
				defineField({
					name: 'cuisine',
					type: 'array',
					of: [{ type: 'string' }],
					options: { layout: 'tags' },
					initialValue: ['Seafood', 'Fried chicken', 'Cajun', 'American'],
				}),
				defineField({
					name: 'sameAs',
					title: 'Social profile URLs',
					description: 'Facebook, Instagram, TikTok, YouTube, LinkedIn, Google Business…',
					type: 'array',
					of: [{ type: 'url' }],
				}),
			],
		}),
		defineField({
			name: 'orderUrl',
			title: 'Fallback order link',
			type: 'url',
			description:
				'Only used if a store has no order link of its own. Normally leave empty: "Order now" opens our own store picker at /order.',
			group: 'business',
		}),
		defineField({
			name: 'appLinks',
			title: 'Mobile app links',
			type: 'object',
			options: { columns: 2 },
			group: 'business',
			fields: [
				defineField({ name: 'ios', title: 'App Store', type: 'url' }),
				defineField({ name: 'android', title: 'Google Play', type: 'url' }),
			],
		}),
		defineField({
			name: 'copyright',
			type: 'array',
			of: [
				{
					type: 'block',
					styles: [{ title: 'Normal', value: 'normal' }],
					lists: [],
				},
			],
			group: 'info',
		}),
	],
	preview: {
		prepare: () => ({
			title: 'Site',
		}),
	},
})
