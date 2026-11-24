import { defineField } from 'sanity'
import { PiTagDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField, { headingFields } from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'deals-grid',
	title: 'Deals',
	type: 'object',
	icon: PiTagDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		...headingFields(),
		defineField({
			name: 'source',
			title: 'Show',
			type: 'string',
			options: {
				list: [
					{ title: 'Featured deals', value: 'featured' },
					{ title: 'All current deals', value: 'all' },
					{ title: 'Hand-picked', value: 'manual' },
				],
				layout: 'radio',
			},
			initialValue: 'featured',
			group: 'content',
		}),
		defineField({
			name: 'deals',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'deal' }] }],
			hidden: ({ parent }) => parent?.source !== 'manual',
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
			options: { list: ['carousel', 'grid'], layout: 'radio', direction: 'horizontal' },
			initialValue: 'carousel',
			group: 'options',
		}),
		themeField('navy'),
	],
	preview: {
		select: { title: 'title', source: 'source' },
		prepare: ({ title, source }) => ({ title: title?.replace(/\*/g, ''), subtitle: `Deals (${source ?? 'featured'})` }),
	},
})
