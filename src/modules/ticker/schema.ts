import { defineArrayMember, defineField } from 'sanity'
import { MdOutlineViewDay } from 'react-icons/md'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'ticker',
	title: 'Ticker (scrolling strip)',
	type: 'object',
	icon: MdOutlineViewDay,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'items',
			description: 'Short phrases that scroll across the strip',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'tickerItem',
					fields: [
						defineField({ name: 'text', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'link', type: 'link' }),
					],
					preview: { select: { title: 'text' } },
				}),
			],
			group: 'content',
		}),
		defineField({
			name: 'tone',
			type: 'string',
			options: {
				list: [
					{ title: 'Gold', value: 'gold' },
					{ title: 'Blue', value: 'blue' },
					{ title: 'Navy', value: 'navy' },
					{ title: 'Red', value: 'red' },
				],
				layout: 'radio',
			},
			initialValue: 'gold',
			group: 'options',
		}),
	],
	preview: {
		select: { items: 'items' },
		prepare: ({ items }) => ({
			title: items?.map((i: any) => i.text).join(' · '),
			subtitle: 'Ticker',
		}),
	},
})
