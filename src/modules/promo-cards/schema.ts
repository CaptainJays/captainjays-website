import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutGrid2 } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'promo-cards',
	title: 'Promo cards (2-up)',
	type: 'object',
	icon: TfiLayoutGrid2,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({ name: 'heading', type: 'string', group: 'content' }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'promoCard',
					fields: [
						defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'text', type: 'string' }),
						defineField({
							name: 'image',
							type: 'image',
							options: { hotspot: true, metadata: ['lqip'] },
							fields: [defineField({ name: 'alt', type: 'string' })],
						}),
						defineField({ name: 'cta', title: 'Call-to-action', type: 'cta' }),
						defineField({
							name: 'tone',
							type: 'string',
							options: {
								list: ['navy', 'blue', 'gold', 'red', 'cream'],
								layout: 'radio',
							},
							initialValue: 'navy',
						}),
					],
					preview: { select: { title: 'heading', subtitle: 'text', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.max(4),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', cards: 'cards' },
		prepare: ({ title, cards }) => ({
			title: title || cards?.map((c: any) => c.heading).join(' + '),
			subtitle: 'Promo cards',
		}),
	},
})
