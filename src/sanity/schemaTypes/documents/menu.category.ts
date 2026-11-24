import { defineField, defineType } from 'sanity'
import { ThListIcon } from '@sanity/icons/ThList'

export const MENUS = [
	{ title: 'Fried Menu', value: 'fried' },
	{ title: 'Fresh Market Menu', value: 'fresh' },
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
			subtitle: menu === 'fresh' ? 'Fresh Market Menu' : 'Fried Menu',
			media,
		}),
	},
})
