import { defineField, defineType } from 'sanity'
import { VscInspect } from 'react-icons/vsc'

export default defineType({
	name: 'cta',
	title: 'Call-to-action',
	icon: VscInspect,
	type: 'object',
	fields: [
		defineField({
			name: 'link',
			type: 'link',
		}),
		defineField({
			name: 'theme',
			type: 'string',
			options: {
				list: [
					{ title: 'Blue button', value: 'action' },
					{ title: 'Gold button', value: 'action-gold' },
					{ title: 'Red button', value: 'action-red' },
					{ title: 'Navy button', value: 'action-navy' },
					{ title: 'Outline button', value: 'action-outline' },
					{ title: 'Ghost', value: 'ghost' },
					{ title: 'Text link', value: 'link' },
				],
			},
		}),
	],
	preview: {
		select: {
			link: 'link',
			pageTitle: 'link.internal.title',
			pageSlug: 'link.internal.metadata.slug.current',
		},
		prepare: ({ link, pageTitle, pageSlug }) => {
			const slug =
				link.type === 'internal'
					? pageSlug === 'index'
						? '/'
						: [pageSlug && `/${pageSlug}`, link.params].filter(Boolean).join('')
					: link.type === 'external'
						? link.external
						: null

			return {
				title: link.label || pageTitle,
				subtitle: slug,
			}
		},
	},
})
