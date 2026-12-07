import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutColumn3Alt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.bento',
	title: 'Three tall cards',
	type: 'object',
	icon: TfiLayoutColumn3Alt,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({ name: 'heading', type: 'string', group: 'content' }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'bentoCard',
					fields: [
						defineField({ name: 'label', type: 'string', validation: (Rule) => Rule.required().max(24) }),
						defineField({ name: 'text', description: 'Slides up on hover.', type: 'text', rows: 2 }),
						photo('image', { description: 'Tall photo (about 3:5).', validation: (Rule: any) => Rule.required() }),
						defineField({
							name: 'showWhole',
							title: 'Show the whole image',
							description: 'For finished graphics with words in them: shows the image uncropped at the top of the card instead of filling it.',
							type: 'boolean',
							initialValue: false,
						}),
						defineField({ name: 'link', type: 'link', validation: (Rule) => Rule.required() }),
					],
					preview: { select: { title: 'label', subtitle: 'text', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.length(3),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', cards: 'cards' },
		prepare: ({ title, cards }) => ({ title: title || cards?.map((c: any) => c.label).join(' · '), subtitle: 'Three tall cards' }),
	},
})
