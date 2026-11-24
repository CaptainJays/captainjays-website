import { defineField, defineType } from 'sanity'
import { PiTagDuotone } from 'react-icons/pi'

export default defineType({
	name: 'deal',
	title: 'Deal',
	type: 'document',
	icon: PiTagDuotone,
	fields: [
		defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({
			name: 'badge',
			type: 'string',
			description: 'Short label on the card, e.g. "App exclusive", "Tuesday only", "New"',
		}),
		defineField({
			name: 'price',
			type: 'string',
			description: 'Shown big on the card, e.g. "$9.99" or "2 for $15". Leave empty to hide.',
		}),
		defineField({ name: 'description', type: 'text', rows: 3 }),
		defineField({
			name: 'image',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
		}),
		defineField({
			name: 'theme',
			type: 'string',
			options: { list: ['blue', 'gold', 'navy', 'red', 'white'], layout: 'radio', direction: 'horizontal' },
			initialValue: 'blue',
		}),
		defineField({
			name: 'cta',
			title: 'Button',
			type: 'cta',
			description: 'Leave empty to send people to the store picker to order.',
		}),
		defineField({ name: 'promoCode', type: 'string', description: 'Optional code shown with a copy button' }),
		defineField({
			name: 'locations',
			type: 'array',
			description: 'Leave empty if the deal runs at every store',
			of: [{ type: 'reference', to: [{ type: 'location' }] }],
		}),
		defineField({
			name: 'startDate',
			type: 'datetime',
			description: 'Hidden before this date',
		}),
		defineField({
			name: 'endDate',
			type: 'datetime',
			description: 'Hidden after this date. Shows a countdown in the last 7 days.',
		}),
		defineField({ name: 'featured', type: 'boolean', description: 'Show on the homepage deals strip', initialValue: true }),
		defineField({ name: 'terms', type: 'text', rows: 2, description: 'Fine print' }),
		defineField({ name: 'order', type: 'number', description: 'Lower numbers show first' }),
	],
	orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
	preview: {
		select: { title: 'title', badge: 'badge', price: 'price', media: 'image', endDate: 'endDate' },
		prepare: ({ title, badge, price, media, endDate }) => ({
			title,
			subtitle: [badge, price, endDate && `ends ${new Date(endDate).toLocaleDateString()}`]
				.filter(Boolean)
				.join(' · '),
			media,
		}),
	},
})
