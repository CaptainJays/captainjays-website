import { defineField } from 'sanity'
import { PiSparkleDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'flavor-stage',
	title: 'Flavor stage (3D scroll)',
	type: 'object',
	icon: PiSparkleDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({ name: 'eyebrow', type: 'string', group: 'content' }),
		defineField({
			name: 'title',
			type: 'text',
			rows: 2,
			description: 'Wrap words in *asterisks* to highlight them',
			group: 'content',
		}),
		defineField({ name: 'text', type: 'text', rows: 3, group: 'content' }),
		defineField({ name: 'ctas', title: 'Buttons', type: 'array', of: [{ type: 'cta' }], group: 'content' }),
		defineField({
			name: 'hero',
			title: 'Center product',
			type: 'string',
			options: {
				list: [
					{ title: 'Lemon Pepper bottle', value: 'bottle-lemonpepper' },
					{ title: 'Blazin’ Cajun bottle', value: 'bottle-cajun' },
					{ title: 'Shrimp seasoning bottle', value: 'bottle-shrimp' },
					{ title: 'Fish seasoning bottle', value: 'bottle-fish' },
				],
			},
			initialValue: 'bottle-lemonpepper',
			group: 'options',
		}),
	],
	preview: {
		select: { title: 'title' },
		prepare: ({ title }) => ({ title: title?.replace(/\*/g, ''), subtitle: 'Flavor stage (3D scroll)' }),
	},
})
