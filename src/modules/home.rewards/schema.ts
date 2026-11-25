import { defineField } from 'sanity'
import { TfiLayoutGrid2Alt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.rewards',
	title: 'Two photos + text (rewards)',
	type: 'object',
	icon: TfiLayoutGrid2Alt,
	groups: [{ name: 'content', default: true }],
	fields: [
		photo('bigImage', { title: 'Tall photo (left)', validation: (Rule: any) => Rule.required(), group: 'content' }),
		photo('smallImage', { title: 'Wide photo (right)', validation: (Rule: any) => Rule.required(), group: 'content' }),
		defineField({ name: 'eyebrow', type: 'string', group: 'content' }),
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', type: 'text', rows: 3, group: 'content' }),
		defineField({ name: 'ctas', title: 'Buttons', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(2), group: 'content' }),
	],
	preview: {
		select: { title: 'heading', subtitle: 'eyebrow', media: 'bigImage' },
	},
})
