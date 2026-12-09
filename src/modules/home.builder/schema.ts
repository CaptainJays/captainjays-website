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
		defineField({ name: 'note', title: 'Note beside the button', type: 'string', group: 'content' }),
		defineField({
			name: 'align',
			title: 'Heading position',
			description: 'Centre: the brush hugs the words, heading and line below centred. Left: the brush runs the full width.',
			type: 'string',
			options: { list: [{ title: 'Centre', value: 'center' }, { title: 'Left', value: 'left' }], layout: 'radio', direction: 'horizontal' },
			initialValue: 'center',
			group: 'content',
		}),
		defineField({
			name: 'items',
			title: 'Steps',
			description:
				'Shown side by side with "or" or "and" between them. A step can list choices (with a photo they show as photo tiles, without as a list) and product photos. Visitors tap a choice and the line above the button updates; the last step shows the fried photo of the picked choice.',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'builderItem',
					fields: [
						defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
						defineField({
							name: 'joiner',
							title: 'Word before this step',
							description: 'Shown in the circle between this step and the one before it. Ignored on the first step.',
							type: 'string',
							options: { list: ['or', 'and'], layout: 'radio', direction: 'horizontal' },
							initialValue: 'or',
						}),
						defineField({
							name: 'choices',
							type: 'array',
							of: [
								defineArrayMember({
									type: 'object',
									name: 'builderChoice',
									fields: [
										defineField({ name: 'label', type: 'string', validation: (Rule) => Rule.required() }),
										defineField({ name: 'detail', type: 'string', description: 'Small line under a tile, e.g. "large or jumbo".' }),
										photo('image'),
										photo('fried', {
											title: 'Fried photo',
											description: 'Shown in the last step while this choice is picked, e.g. the fried fish for Fish.',
										}),
										defineField({ name: 'selected', title: 'Selected at first', type: 'boolean', initialValue: false }),
									],
									preview: { select: { title: 'label', subtitle: 'detail', media: 'image' } },
								}),
							],
						}),
						defineField({
							name: 'images',
							title: 'Product photos',
							type: 'array',
							of: [
								defineArrayMember({
									type: 'image',
									options: { hotspot: true, metadata: ['lqip'] },
									fields: [defineField({ name: 'alt', type: 'string', description: 'Describe the photo for screen readers.' })],
								}),
							],
							validation: (Rule) => Rule.max(3),
						}),
						defineField({ name: 'text', title: 'Caption', type: 'text', rows: 2 }),
					],
					preview: { select: { title: 'title', subtitle: 'text', media: 'images.0' } },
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
