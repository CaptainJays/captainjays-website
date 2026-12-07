import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutColumn2Alt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

// The _type keeps its old name so existing content still resolves; it renders flat cards now.
export default defineModule({
	name: 'home.promo-slider',
	title: 'Split cards (words + photo)',
	type: 'object',
	icon: TfiLayoutColumn2Alt,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({
			name: 'slides',
			title: 'Cards',
			description: 'Two cards sit side by side on a computer and stack on a phone.',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'promoSlide',
					title: 'Card',
					fields: [
						defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'text', type: 'string' }),
						defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1) }),
						photo('image', { description: 'Shown tall beside the words: set the hotspot on the part that matters.', validation: (Rule: any) => Rule.required() }),
					],
					preview: { select: { title: 'heading', subtitle: 'text', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.min(1).max(2),
			group: 'content',
		}),
	],
	preview: {
		select: { slides: 'slides' },
		prepare: ({ slides }) => ({ title: slides?.map((s: any) => s.heading).join(' and '), subtitle: 'Split cards' }),
	},
})
