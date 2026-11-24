import { defineField } from 'sanity'
import { PinIcon } from '@sanity/icons/Pin'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'store-finder',
	title: 'Store finder',
	type: 'object',
	icon: PinIcon,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'heading',
			type: 'string',
			initialValue: 'Find your Captain Jay’s',
			group: 'content',
		}),
		defineField({ name: 'text', type: 'string', group: 'content' }),
	],
	preview: {
		select: { title: 'heading' },
		prepare: ({ title }) => ({ title, subtitle: 'Store finder' }),
	},
})
