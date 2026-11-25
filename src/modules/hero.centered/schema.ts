import { defineField } from 'sanity'
import { TfiLayoutCtaCenter } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'hero.centered',
	title: 'Hero (centered on photo)',
	type: 'object',
	icon: TfiLayoutCtaCenter,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', type: 'text', rows: 3, group: 'content' }),
		defineField({
			name: 'ctas',
			title: 'Buttons',
			type: 'array',
			of: [{ type: 'cta' }],
			validation: (Rule) => Rule.max(2),
			group: 'content',
		}),
		photo('image', {
			description: 'Wide background photo (text sits on a dark tint).',
			validation: (Rule: any) => Rule.required(),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Hero (centered)', media }),
	},
})
