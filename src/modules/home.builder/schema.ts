import { defineArrayMember, defineField } from 'sanity'
import { VscListOrdered } from 'react-icons/vsc'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.builder',
	title: 'Steps with "or" (You Buy, We Fry)',
	type: 'object',
	icon: VscListOrdered,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', title: 'Intro', type: 'text', rows: 2, group: 'content' }),
		defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1), group: 'content' }),
		defineField({ name: 'note', title: 'Note under the button', type: 'string', group: 'content' }),
		defineField({
			name: 'items',
			title: 'Steps',
			description: 'Shown side by side with "or" between them. Use cut-out photos (PNG with a transparent background) so the food floats on the page.',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'builderItem',
					fields: [
						defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'text', type: 'text', rows: 2 }),
						photo('image', { validation: (Rule: any) => Rule.required() }),
					],
					preview: { select: { title: 'title', subtitle: 'text', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.min(2).max(3),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', items: 'items' },
		prepare: ({ title, items }) => ({ title, subtitle: `${items?.length ?? 0} steps` }),
	},
})
