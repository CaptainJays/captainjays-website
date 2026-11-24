import { defineField, defineType } from 'sanity'
import { PiListBulletsDuotone } from 'react-icons/pi'

export default defineType({
	name: 'menu.category',
	title: 'Menu category',
	type: 'document',
	icon: PiListBulletsDuotone,
	fields: [
		defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() }),
		defineField({
			name: 'menu',
			type: 'string',
			options: {
				list: [
					{ title: 'Fried menu', value: 'fried' },
					{ title: 'Fresh market', value: 'fresh' },
				],
				layout: 'radio',
				direction: 'horizontal',
			},
			initialValue: 'fried',
		}),
		defineField({ name: 'description', type: 'text', rows: 2 }),
		defineField({
			name: 'icon',
			type: 'string',
			description: 'Fallback illustration when there is no photo',
			options: { list: ['fish', 'chicken', 'wings', 'shrimp', 'sides', 'combo', 'drink', 'dessert', 'seasoning'] },
		}),
		defineField({
			name: 'image',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
		}),
		defineField({ name: 'order', type: 'number' }),
	],
	orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
	preview: {
		select: { title: 'title', menu: 'menu', media: 'image' },
		prepare: ({ title, menu, media }) => ({ title, subtitle: menu === 'fresh' ? 'Fresh market' : 'Fried menu', media }),
	},
})
