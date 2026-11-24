import { defineField } from 'sanity'
import { PiBowlFoodDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField, { headingFields } from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'menu-showcase',
	title: 'Menu showcase',
	type: 'object',
	icon: PiBowlFoodDuotone,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		...headingFields(),
		defineField({
			name: 'source',
			title: 'Show',
			type: 'string',
			options: {
				list: [
					{ title: 'Menu categories (tiles)', value: 'categories' },
					{ title: 'Full menu (every category with its items)', value: 'full' },
					{ title: 'Fan favorites (items marked featured)', value: 'featured' },
					{ title: 'Items from one category', value: 'category' },
					{ title: 'Hand-picked items', value: 'manual' },
				],
				layout: 'radio',
			},
			initialValue: 'categories',
			group: 'content',
		}),
		defineField({
			name: 'category',
			type: 'reference',
			to: [{ type: 'menu.category' }],
			hidden: ({ parent }) => parent?.source !== 'category',
			group: 'content',
		}),
		defineField({
			name: 'items',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'menu.item' }] }],
			hidden: ({ parent }) => parent?.source !== 'manual',
			group: 'content',
		}),
		defineField({
			name: 'ctas',
			title: 'Buttons',
			type: 'array',
			of: [{ type: 'cta' }],
			group: 'content',
		}),
		themeField('cream'),
	],
	preview: {
		select: { title: 'title', source: 'source' },
		prepare: ({ title, source }) => ({ title: title?.replace(/\*/g, ''), subtitle: `Menu showcase (${source ?? 'categories'})` }),
	},
})
