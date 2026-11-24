import { defineField } from 'sanity'
import { IoFastFoodOutline } from 'react-icons/io5'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'menu-showcase',
	title: 'Menu showcase (best sellers)',
	type: 'object',
	icon: IoFastFoodOutline,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'heading',
			type: 'string',
			initialValue: 'Try our best sellers',
			group: 'content',
		}),
		defineField({
			name: 'text',
			type: 'string',
			group: 'content',
		}),
		defineField({
			name: 'items',
			description:
				'Pick items by hand, or leave empty to show items marked “Best seller (homepage)”.',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'menu.item' }] }],
			group: 'content',
		}),
		defineField({
			name: 'ctas',
			title: 'Call-to-actions',
			type: 'array',
			of: [{ type: 'cta' }],
			group: 'content',
		}),
		defineField({
			name: 'limit',
			type: 'number',
			initialValue: 8,
			validation: (Rule) => Rule.min(1).max(16),
			group: 'options',
		}),
		defineField({
			name: 'tone',
			type: 'string',
			options: {
				list: [
					{ title: 'Blue', value: 'blue' },
					{ title: 'Cream', value: 'cream' },
					{ title: 'White', value: 'white' },
				],
				layout: 'radio',
			},
			initialValue: 'blue',
			group: 'options',
		}),
	],
	preview: {
		select: { title: 'heading' },
		prepare: ({ title }) => ({ title, subtitle: 'Menu showcase' }),
	},
})
