import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutMediaLeftAlt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'split-blocks',
	title: 'Photo + text blocks (alternating)',
	type: 'object',
	icon: TfiLayoutMediaLeftAlt,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({
			name: 'blocks',
			description: 'Photos alternate sides automatically: left, right, left…',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'splitBlock',
					fields: [
						photo('image', { validation: (Rule: any) => Rule.required() }),
						defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'text', type: 'text', rows: 3 }),
						defineField({
							name: 'ctas',
							title: 'Button',
							type: 'array',
							of: [{ type: 'cta' }],
							validation: (Rule) => Rule.max(1),
						}),
					],
					preview: { select: { title: 'heading', subtitle: 'text', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.min(1),
			group: 'content',
		}),
	],
	preview: {
		select: { blocks: 'blocks' },
		prepare: ({ blocks }) => ({
			title: blocks?.map((b: any) => b.heading).join(' · '),
			subtitle: 'Photo + text blocks',
		}),
	},
})
