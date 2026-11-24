import { defineArrayMember, defineField } from 'sanity'
import { PiSquaresFourDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField, { headingFields } from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'feature-grid',
	title: 'Features / steps',
	type: 'object',
	icon: PiSquaresFourDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		...headingFields(),
		defineField({
			name: 'items',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'feature',
					fields: [
						defineField({ name: 'title', type: 'string' }),
						defineField({ name: 'text', type: 'text', rows: 3 }),
						defineField({
							name: 'icon',
							type: 'string',
							options: { list: ['fish', 'chicken', 'wings', 'shrimp', 'sides', 'combo', 'drink', 'seasoning', 'lemon'] },
						}),
						defineField({
							name: 'image',
							type: 'image',
							options: { hotspot: true },
							fields: [defineField({ name: 'alt', type: 'string' })],
						}),
					],
					preview: { select: { title: 'title', subtitle: 'text', media: 'image' } },
				}),
			],
			group: 'content',
		}),
		defineField({ name: 'ctas', title: 'Buttons', type: 'array', of: [{ type: 'cta' }], group: 'content' }),
		defineField({
			name: 'layout',
			type: 'string',
			options: {
				list: [
					{ title: 'Numbered steps', value: 'steps' },
					{ title: 'Cards', value: 'cards' },
				],
				layout: 'radio',
				direction: 'horizontal',
			},
			initialValue: 'cards',
			group: 'options',
		}),
		themeField('white'),
	],
	preview: {
		select: { title: 'title', items: 'items' },
		prepare: ({ title, items }) => ({ title: title?.replace(/\*/g, ''), subtitle: `Features (${items?.length ?? 0})` }),
	},
})
