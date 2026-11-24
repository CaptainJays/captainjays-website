import { defineField } from 'sanity'
import { PiStarDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField, { headingFields } from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'reviews-wall',
	title: 'Reviews',
	type: 'object',
	icon: PiStarDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		...headingFields(),
		defineField({
			name: 'source',
			title: 'Show',
			type: 'string',
			options: {
				list: [
					{ title: 'Featured reviews', value: 'featured' },
					{ title: 'Hand-picked', value: 'manual' },
				],
				layout: 'radio',
			},
			initialValue: 'featured',
			group: 'content',
		}),
		defineField({
			name: 'reviews',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'review' }] }],
			hidden: ({ parent }) => parent?.source !== 'manual',
			group: 'content',
		}),
		defineField({
			name: 'rating',
			title: 'Overall rating (optional)',
			type: 'object',
			description: 'Your real public rating, e.g. 4.6 from 2,300 Google reviews',
			options: { columns: 3 },
			fields: [
				defineField({ name: 'value', type: 'number' }),
				defineField({ name: 'count', type: 'string' }),
				defineField({ name: 'source', type: 'string', initialValue: 'Google' }),
			],
			group: 'content',
		}),
		defineField({
			name: 'ctas',
			title: 'Buttons',
			type: 'array',
			of: [{ type: 'cta' }],
			group: 'content',
		}),
		defineField({
			name: 'layout',
			type: 'string',
			options: { list: ['marquee', 'grid'], layout: 'radio', direction: 'horizontal' },
			initialValue: 'marquee',
			group: 'options',
		}),
		themeField('cream'),
	],
	preview: {
		select: { title: 'title' },
		prepare: ({ title }) => ({ title: title?.replace(/\*/g, ''), subtitle: 'Reviews' }),
	},
})
