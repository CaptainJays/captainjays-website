import { defineField, defineType } from 'sanity'
import { IoFastFoodOutline } from 'react-icons/io5'

export default defineType({
	name: 'menu.item',
	title: 'Menu item',
	type: 'document',
	icon: IoFastFoodOutline,
	fields: [
		defineField({
			name: 'title',
			type: 'string',
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: 'category',
			type: 'reference',
			to: [{ type: 'menu.category' }],
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: 'description',
			description: 'One or two short lines. No prices — they vary by store.',
			type: 'text',
			rows: 2,
		}),
		defineField({
			name: 'image',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
		}),
		defineField({
			name: 'options',
			description: 'Sizes or choices, e.g. "10 pc", "15 pc", "Lemon Pepper"',
			type: 'array',
			of: [{ type: 'string' }],
			options: { layout: 'tags' },
		}),
		defineField({
			name: 'badge',
			type: 'string',
			options: {
				list: [
					{ title: 'New', value: 'new' },
					{ title: 'Best seller', value: 'best-seller' },
					{ title: 'Spicy', value: 'spicy' },
					{ title: 'Limited time', value: 'limited' },
				],
			},
		}),
		defineField({
			name: 'featured',
			title: 'Best seller (homepage)',
			description: 'Shows in the homepage best-seller row',
			type: 'boolean',
			initialValue: false,
		}),
		defineField({
			name: 'sortOrder',
			type: 'number',
			initialValue: 100,
		}),
	],
	orderings: [
		{
			title: 'Menu order',
			name: 'sortOrder',
			by: [{ field: 'sortOrder', direction: 'asc' }],
		},
	],
	preview: {
		select: {
			title: 'title',
			category: 'category.title',
			featured: 'featured',
			media: 'image',
		},
		prepare: ({ title, category, featured, media }) => ({
			title,
			subtitle: [category, featured && '★ Best seller']
				.filter(Boolean)
				.join(' · '),
			media,
		}),
	},
})
