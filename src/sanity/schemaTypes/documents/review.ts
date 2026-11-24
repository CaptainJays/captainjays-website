import { defineField, defineType } from 'sanity'
import { PiStarDuotone } from 'react-icons/pi'

export default defineType({
	name: 'review',
	title: 'Review',
	type: 'document',
	icon: PiStarDuotone,
	description: 'Paste real customer reviews (with permission or from public review sites).',
	fields: [
		defineField({ name: 'author', type: 'string', validation: (Rule) => Rule.required() }),
		defineField({
			name: 'rating',
			type: 'number',
			options: { list: [5, 4, 3, 2, 1], layout: 'radio', direction: 'horizontal' },
			initialValue: 5,
			validation: (Rule) => Rule.required().min(1).max(5),
		}),
		defineField({ name: 'text', title: 'Review', type: 'text', rows: 4, validation: (Rule) => Rule.required() }),
		defineField({
			name: 'source',
			type: 'string',
			options: { list: ['Google', 'Yelp', 'Facebook', 'DoorDash', 'Uber Eats', 'Instagram', 'TikTok', 'In store'] },
		}),
		defineField({ name: 'sourceUrl', type: 'url' }),
		defineField({ name: 'date', type: 'date' }),
		defineField({ name: 'location', type: 'reference', to: [{ type: 'location' }] }),
		defineField({
			name: 'avatar',
			type: 'image',
			options: { hotspot: true },
		}),
		defineField({ name: 'featured', type: 'boolean', initialValue: true }),
	],
	preview: {
		select: { author: 'author', rating: 'rating', text: 'text', source: 'source', media: 'avatar' },
		prepare: ({ author, rating, text, source, media }) => ({
			title: `${'★'.repeat(rating ?? 0)} ${author ?? ''}`,
			subtitle: [source, text].filter(Boolean).join(' · '),
			media,
		}),
	},
})
