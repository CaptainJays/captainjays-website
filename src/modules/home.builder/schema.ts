import { defineArrayMember, defineField } from 'sanity'
import { VscListSelection } from 'react-icons/vsc'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.builder',
	title: 'Accordion + photo',
	type: 'object',
	icon: VscListSelection,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({
			name: 'items',
			description: 'The first item starts open. Its photo fills the right side.',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'builderItem',
					fields: [
						defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({ name: 'text', type: 'text', rows: 2 }),
						defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1) }),
						photo('image', { validation: (Rule: any) => Rule.required() }),
					],
					preview: { select: { title: 'title', subtitle: 'text', media: 'image' } },
				}),
			],
			validation: (Rule) => Rule.min(2).max(6),
			group: 'content',
		}),
	],
	preview: {
		select: { title: 'heading', items: 'items' },
		prepare: ({ title, items }) => ({ title, subtitle: `Accordion · ${items?.length ?? 0} items` }),
	},
})
