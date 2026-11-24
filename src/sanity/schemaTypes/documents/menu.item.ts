import { defineField, defineType } from 'sanity'
import { PiBowlFoodDuotone } from 'react-icons/pi'

export default defineType({
	name: 'menu.item',
	title: 'Menu item',
	type: 'document',
	icon: PiBowlFoodDuotone,
	fields: [
		defineField({ name: 'name', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({ name: 'category', type: 'reference', to: [{ type: 'menu.category' }] }),
		defineField({ name: 'description', type: 'text', rows: 3 }),
		defineField({
			name: 'price',
			type: 'string',
			description: 'Optional, e.g. "$8.99" or "from $6.49". Prices can vary by store.',
		}),
		defineField({
			name: 'image',
			type: 'image',
			description: 'Use a transparent PNG/WebP cut-out for the floating 3D look',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
		}),
		defineField({
			name: 'badges',
			type: 'array',
			of: [{ type: 'string' }],
			options: {
				list: ['Fan favorite', 'New', 'Spicy', 'Signature', 'Limited time', 'Family size'],
				layout: 'grid',
			},
		}),
		defineField({ name: 'calories', type: 'string' }),
		defineField({ name: 'featured', type: 'boolean', description: 'Show in "Fan favorites" sections', initialValue: false }),
		defineField({ name: 'order', type: 'number' }),
	],
	orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
	preview: {
		select: { title: 'name', category: 'category.title', price: 'price', media: 'image' },
		prepare: ({ title, category, price, media }) => ({
			title,
			subtitle: [category, price].filter(Boolean).join(' · '),
			media,
		}),
	},
})
