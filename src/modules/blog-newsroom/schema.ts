import { defineField } from 'sanity'
import { TfiLayoutGrid3Alt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'blog-newsroom',
	title: 'Blog newsroom',
	type: 'object',
	icon: TfiLayoutGrid3Alt,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({
			name: 'heading',
			description: 'Big title on the photo, e.g. “News & Stories”.',
			type: 'string',
			validation: (Rule) => Rule.required(),
			group: 'content',
		}),
		photo('image', { description: 'Wide hero photo.', validation: (Rule: any) => Rule.required(), group: 'content' }),
		defineField({
			name: 'featured',
			title: 'Featured posts',
			description: 'Up to 3 cards at the top. Leave empty to show the newest 3.',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'blog.post' }] }],
			validation: (Rule) => Rule.max(3),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Blog newsroom', media }),
	},
})
