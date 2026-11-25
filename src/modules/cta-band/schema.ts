import { defineField } from 'sanity'
import { TfiLayoutCtaBtnRight } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'cta-band',
	title: 'Call-to-action band',
	type: 'object',
	icon: TfiLayoutCtaBtnRight,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', type: 'string', group: 'content' }),
		defineField({
			name: 'ctas',
			title: 'Buttons',
			type: 'array',
			of: [{ type: 'cta' }],
			validation: (Rule) => Rule.max(2),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading' },
		prepare: ({ title }) => ({ title, subtitle: 'Call-to-action band' }),
	},
})
