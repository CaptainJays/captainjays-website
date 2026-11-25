import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutTabWindow } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'home.menu-tabs',
	title: 'Menu tabs (3-up cards)',
	type: 'object',
	icon: TfiLayoutTabWindow,
	groups: [{ name: 'content', default: true }],
	fields: [
		defineField({
			name: 'tabs',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'menuTab',
					fields: [
						defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required().max(24) }),
						defineField({
							name: 'items',
							description: 'Three menu items look best (cards scroll sideways on phones).',
							type: 'array',
							of: [{ type: 'reference', to: [{ type: 'menu.item' }] }],
							validation: (Rule) => Rule.required().min(1).max(6),
						}),
					],
					preview: { select: { title: 'title', items: 'items' }, prepare: ({ title, items }) => ({ title, subtitle: `${items?.length ?? 0} items` }) },
				}),
			],
			validation: (Rule) => Rule.min(1).max(4),
			group: 'content',
		}),
	],
	preview: {
		select: { tabs: 'tabs' },
		prepare: ({ tabs }) => ({ title: tabs?.map((t: any) => t.title).join(' · '), subtitle: 'Menu tabs' }),
	},
})
