import { defineField, defineType } from 'sanity'

export default defineType({
	name: 'site',
	title: 'Site',
	type: 'document',
	groups: [
		{ name: 'branding', default: true },
		{ name: 'navigation' },
		{ name: 'business' },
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
			name: 'orderUrl',
			title: 'Order Now URL',
			description: 'Default online ordering link (store picker)',
			type: 'url',
			initialValue: 'https://captainjays.orderexperience.net/locations',
			group: 'business',
		}),
		defineField({
			name: 'orderHeading',
			title: 'Order page heading',
			description: 'Big heading on /order (the “Order online” store picker)',
			type: 'string',
			initialValue: 'Order online',
			group: 'business',
		}),
		defineField({
			name: 'orderIntro',
			title: 'Order page intro',
			description: 'One line under the heading on /order',
			type: 'text',
			rows: 2,
			initialValue: 'Pick your Captain Jay’s and we’ll take you straight to its menu.',
			group: 'business',
		}),
		defineField({
			name: 'phone',
			title: 'Main phone',
			type: 'string',
			group: 'business',
		}),
		defineField({
			name: 'email',
			title: 'Support email',
			type: 'string',
			group: 'business',
		}),
		defineField({
			name: 'shopUrl',
			title: 'Shopify store URL',
			type: 'url',
			group: 'business',
		}),
		defineField({
			name: 'appStoreUrl',
			title: 'App Store URL',
			type: 'url',
			group: 'business',
		}),
		defineField({
			name: 'googlePlayUrl',
			title: 'Google Play URL',
			type: 'url',
			group: 'business',
		}),
		defineField({
			name: 'newsletter',
			title: 'Footer newsletter strip',
			type: 'object',
			group: 'business',
			fields: [
				defineField({ name: 'heading', type: 'string' }),
				defineField({ name: 'text', type: 'string' }),
				defineField({
					name: 'endpoint',
					description:
						'Where the email is POSTed (e.g. Klaviyo, Mailchimp or Formspree form URL). Leave empty to show app download buttons instead.',
					type: 'url',
				}),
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
