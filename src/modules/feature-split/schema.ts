import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutMediaRight } from 'react-icons/tfi'
import { getBlockText } from '@/lib/utils'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'feature-split',
	title: 'Feature band (photo + text)',
	type: 'object',
	icon: TfiLayoutMediaRight,
	groups: [
		{ name: 'content', default: true },
		{ name: 'image' },
		{ name: 'options' },
	],
	fields: [
		defineField({
			name: 'heading',
			type: 'string',
			group: 'content',
		}),
		defineField({
			name: 'content',
			type: 'array',
			of: [{ type: 'block' }],
			group: 'content',
		}),
		defineField({
			name: 'badges',
			description: 'Short tags, e.g. "EBT accepted"',
			type: 'array',
			of: [{ type: 'string' }],
			options: { layout: 'tags' },
			group: 'content',
		}),
		defineField({
			name: 'steps',
			description: 'Optional numbered steps (e.g. how You Buy, We Fry works)',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'step',
					fields: [
						defineField({ name: 'title', type: 'string' }),
						defineField({ name: 'text', type: 'string' }),
					],
				}),
			],
			validation: (Rule) => Rule.max(4),
			group: 'content',
		}),
		defineField({
			name: 'ctas',
			title: 'Call-to-actions',
			type: 'array',
			of: [{ type: 'cta' }],
			group: 'content',
		}),
		defineField({
			name: 'image',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
			group: 'image',
		}),
		defineField({
			name: 'imageFit',
			description: 'Cover fills the half; Contain shows a cut-out product on the band color',
			type: 'string',
			options: { list: ['cover', 'contain'], layout: 'radio' },
			initialValue: 'cover',
			group: 'image',
		}),
		defineField({
			name: 'imageOnLeft',
			type: 'boolean',
			initialValue: false,
			group: 'image',
		}),
		defineField({
			name: 'tone',
			type: 'string',
			options: {
				list: [
					{ title: 'Cream (Fresh Market)', value: 'cream' },
					{ title: 'Seafoam (Fresh Market)', value: 'seafoam' },
					{ title: 'Blue', value: 'blue' },
					{ title: 'Navy', value: 'navy' },
					{ title: 'Gold', value: 'gold' },
					{ title: 'White', value: 'white' },
				],
			},
			initialValue: 'cream',
			group: 'options',
		}),
	],
	preview: {
		select: { heading: 'heading', content: 'content', media: 'image' },
		prepare: ({ heading, content, media }) => ({
			title: heading || getBlockText(content),
			subtitle: 'Feature band',
			media,
		}),
	},
})
