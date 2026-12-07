import { defineField } from 'sanity'
import { TfiLayoutMediaOverlayAlt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.feature',
	title: 'Wide photo + caption',
	type: 'object',
	icon: TfiLayoutMediaOverlayAlt,
	groups: [{ name: 'content', default: true }],
	fields: [
		photo('image', { description: 'Wide photo (about 2.4:1). With a second photo, this one keeps its own shape (a tall storefront works).', validation: (Rule: any) => Rule.required(), group: 'content' }),
		photo('secondImage', { title: 'Second photo', description: 'Optional. Shown beside the first photo, filling the rest of the row.', group: 'content' }),
		defineField({ name: 'eyebrow', type: 'string', group: 'content' }),
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', type: 'text', rows: 2, group: 'content' }),
		defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1), group: 'content' }),
	],
	preview: {
		select: { title: 'heading', subtitle: 'eyebrow', media: 'image' },
	},
})
