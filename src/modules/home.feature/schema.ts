import { defineField } from 'sanity'
import { TfiLocationPin } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

// The _type keeps its old name so existing content still resolves; it renders the store search block now.
export default defineModule({
	name: 'home.feature',
	title: 'Photo + store search (Come see us)',
	type: 'object',
	icon: TfiLocationPin,
	groups: [{ name: 'content', default: true }],
	fields: [
		photo('image', { description: 'A store photo, shown 4:3 beside the search.', validation: (Rule: any) => Rule.required(), group: 'content' }),
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', type: 'text', rows: 2, group: 'content' }),
		defineField({
			name: 'ctas',
			title: 'Link',
			description: 'A text link under the store search, e.g. Order online.',
			type: 'array',
			of: [{ type: 'cta' }],
			validation: (Rule) => Rule.max(1),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Photo + store search', media }),
	},
})
