import { defineField } from 'sanity'
import { PiTextAaDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'marquee',
	title: 'Marquee ticker',
	type: 'object',
	icon: PiTextAaDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'items',
			type: 'array',
			of: [{ type: 'string' }],
			description: 'Short phrases that scroll across the screen',
			group: 'content',
		}),
		defineField({
			name: 'separator',
			type: 'string',
			options: { list: ['spark', 'anchor', 'fish', 'star'], layout: 'radio', direction: 'horizontal' },
			initialValue: 'spark',
			group: 'options',
		}),
		defineField({
			name: 'speed',
			type: 'number',
			description: 'Seconds per loop (lower = faster)',
			initialValue: 35,
			group: 'options',
		}),
		defineField({ name: 'reverse', type: 'boolean', group: 'options' }),
		defineField({ name: 'tilted', type: 'boolean', description: 'Slightly rotated band', initialValue: true, group: 'options' }),
		themeField('gold'),
	],
	preview: {
		select: { items: 'items' },
		prepare: ({ items }) => ({ title: (items ?? []).join(' • '), subtitle: 'Marquee' }),
	},
})
