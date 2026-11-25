import { defineField } from 'sanity'
import { TfiLayoutMediaCenterAlt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.hero',
	title: 'Homepage hero',
	type: 'object',
	icon: TfiLayoutMediaCenterAlt,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'heading',
			description: 'Short and loud. Shown in capitals on a gold highlight.',
			type: 'string',
			validation: (Rule) => Rule.required().max(48),
			group: 'content',
		}),
		defineField({ name: 'text', type: 'string', group: 'content' }),
		defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1), group: 'content' }),
		photo('image', { description: 'Full-bleed photo, at least 2400px wide.', validation: (Rule: any) => Rule.required(), group: 'content' }),
		photo('mobileImage', { description: 'Optional portrait crop for phones.', group: 'content' }),
		defineField({
			name: 'sticker',
			description: 'Optional tag, e.g. “Limited time!”',
			type: 'string',
			validation: (Rule) => Rule.max(20),
			group: 'options',
		}),
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Homepage hero', media }),
	},
})
