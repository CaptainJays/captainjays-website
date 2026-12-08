import { defineArrayMember, defineField } from 'sanity'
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
		defineField({
			name: 'photos',
			title: 'Store photos',
			description:
				'Shown as a stack of photos beside the search; visitors drag or tap through them and they cycle on their own. First photo shows on top. Landscape photos, at least 1200px wide.',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'image',
					options: { hotspot: true, metadata: ['lqip'] },
					fields: [defineField({ name: 'alt', type: 'string', description: 'Describe the photo for screen readers.' })],
				}),
			],
			validation: (Rule) => Rule.min(2).max(6),
			group: 'content',
		}),
		photo('image', { title: 'Single photo (fallback)', description: 'Used only if there are fewer than 2 store photos above.', group: 'content' }),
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
		select: { title: 'heading', media: 'photos.0' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Photo + store search', media }),
	},
})
