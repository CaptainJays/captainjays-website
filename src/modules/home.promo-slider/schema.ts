import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutSliderAlt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.promo-slider',
	title: 'Promo slider (photo + colour panel)',
	type: 'object',
	icon: TfiLayoutSliderAlt,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({
			name: 'slides',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'promoSlide',
					fields: [
						photo('image', { validation: (Rule: any) => Rule.required() }),
						defineField({
							name: 'studio',
							title: 'Product shot on white',
							description: 'Tick for cut-out/studio photos so the whole product shows.',
							type: 'boolean',
							initialValue: false,
						}),
						defineField({ name: 'eyebrow', type: 'string' }),
						defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'text', type: 'string' }),
						defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1) }),
						defineField({
							name: 'tone',
							type: 'string',
							options: { list: ['gold', 'sky', 'blue', 'red', 'cream'], layout: 'radio', direction: 'horizontal' },
							initialValue: 'gold',
						}),
					],
					preview: { select: { title: 'heading', subtitle: 'eyebrow', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.min(1).max(6),
			group: 'content',
		}),
	],
	preview: {
		select: { slides: 'slides' },
		prepare: ({ slides }) => ({ title: slides?.map((s: any) => s.heading).join(' · '), subtitle: 'Promo slider' }),
	},
})
