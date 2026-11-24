import { defineField } from 'sanity'
import { PiMapPinAreaDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField, { headingFields } from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'location-finder',
	title: 'Store finder / order picker',
	type: 'object',
	icon: PiMapPinAreaDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		...headingFields(),
		defineField({
			name: 'mode',
			type: 'string',
			description: '"Order" makes the order button the hero of every card (use on /order).',
			options: {
				list: [
					{ title: 'Order picker', value: 'order' },
					{ title: 'Store directory', value: 'browse' },
				],
				layout: 'radio',
				direction: 'horizontal',
			},
			initialValue: 'browse',
			group: 'options',
		}),
		defineField({
			name: 'limit',
			type: 'number',
			description: 'Show only this many stores until the visitor searches (e.g. 3 on the homepage). Empty = all.',
			group: 'options',
		}),
		themeField('cream'),
	],
	preview: {
		select: { title: 'title', mode: 'mode' },
		prepare: ({ title, mode }) => ({ title: title?.replace(/\*/g, '') || 'Store finder', subtitle: `Store finder (${mode ?? 'browse'})` }),
	},
})
