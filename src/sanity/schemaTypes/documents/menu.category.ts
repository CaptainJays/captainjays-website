import { defineField, defineType } from 'sanity'
import { ThListIcon } from '@sanity/icons/ThList'

export const MENUS = [
	{ title: 'Fried Menu', value: 'fried' },
	{ title: 'Fresh Market Menu', value: 'fresh' },
	{ title: 'Homepage only (not on the menu pages)', value: 'home' },
]

export default defineType({
	name: 'menu.category',
	title: 'Menu category',
	type: 'document',
	icon: ThListIcon,
	fields: [
		defineField({
			name: 'title',
			type: 'string',
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: 'slug',
			description: 'URL: /menu/<menu>/<slug>',
			type: 'slug',
			options: { source: 'title' },
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: 'menu',
			type: 'string',
			options: { list: MENUS, layout: 'radio' },
			initialValue: 'fried',
			validation: (Rule) => Rule.required(),
		}),
		defineField({
			name: 'blurb',
			description: 'One line under the category name',
			type: 'text',
			rows: 2,
		}),
		defineField({
			name: 'image',
			description: 'Category tile photo',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
		}),
		defineField({
			name: 'ebt',
			title: 'EBT on raw items',
			description: 'Fresh Market: raw items in this category can be paid with EBT',
			type: 'boolean',
			initialValue: false,
		}),
		defineField({
			name: 'fryFee',
			title: 'Frying fee note',
			description: 'Shown on the tile, the category page and each item, e.g. "$1.00 frying fee per item, by request". Leave empty if it doesn’t apply.',
			type: 'string',
		}),
		defineField({
			name: 'footnote',
			description: 'Small print under the items, e.g. "† All catfish items are Catfish Swai."',
			type: 'string',
		}),
		defineField({
			name: 'flavors',
			description: 'Sauce / seasoning choices, grouped like the menu board',
			type: 'array',
			of: [
				{
					type: 'object',
					name: 'flavorGroup',
					fields: [
						defineField({ name: 'group', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'names', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
					],
					preview: { select: { title: 'group', names: 'names' }, prepare: ({ title, names }) => ({ title, subtitle: names?.join(', ') }) },
				},
			],
		}),
		defineField({
			name: 'sortOrder',
			description: 'Lower numbers show first',
			type: 'number',
			initialValue: 100,
		}),
	],
	orderings: [
		{
			title: 'Menu order',
			name: 'sortOrder',
			by: [
				{ field: 'menu', direction: 'asc' },
				{ field: 'sortOrder', direction: 'asc' },
			],
		},
	],
	preview: {
		select: { title: 'title', menu: 'menu', media: 'image' },
		prepare: ({ title, menu, media }) => ({
			title,
			subtitle: MENUS.find((m) => m.value === menu)?.title,
			media,
		}),
	},
})
