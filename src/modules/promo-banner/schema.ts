import { defineField } from 'sanity'
import { PiImageSquareDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'promo-banner',
	title: 'Promo banner',
	type: 'object',
	icon: PiImageSquareDuotone,
	groups: [{ name: 'content', default: true }, { name: 'media' }, { name: 'options' }],
	fields: [
		defineField({ name: 'eyebrow', type: 'string', group: 'content' }),
		defineField({
			name: 'title',
			type: 'text',
			rows: 2,
			description: 'Wrap words in *asterisks* to highlight them',
			group: 'content',
		}),
		defineField({ name: 'text', type: 'text', rows: 3, group: 'content' }),
		defineField({ name: 'ctas', title: 'Buttons', type: 'array', of: [{ type: 'cta' }], group: 'content' }),
		defineField({
			name: 'stats',
			type: 'array',
			description: 'Optional big numbers, e.g. value "2003" label "Serving Detroit since"',
			of: [
				{
					type: 'object',
					name: 'stat',
					fields: [
						defineField({ name: 'value', type: 'string' }),
						defineField({ name: 'label', type: 'string' }),
					],
					preview: { select: { title: 'value', subtitle: 'label' } },
				},
			],
			group: 'content',
		}),
		defineField({
			name: 'image',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
			group: 'media',
		}),
		defineField({
			name: 'illustration',
			type: 'string',
			description: 'Shown when there is no image',
			options: { list: ['chicken', 'fish', 'wings', 'shrimp', 'sides', 'combo', 'seasoning', 'lemon'] },
			initialValue: 'chicken',
			group: 'media',
		}),
		defineField({
			name: 'layout',
			type: 'string',
			options: {
				list: [
					{ title: 'Image right', value: 'right' },
					{ title: 'Image left', value: 'left' },
					{ title: 'Full-bleed photo', value: 'full' },
				],
				layout: 'radio',
				direction: 'horizontal',
			},
			initialValue: 'right',
			group: 'options',
		}),
		defineField({ name: 'sticker', type: 'string', description: 'Optional spinning sticker text', group: 'options' }),
		themeField('gold'),
	],
	preview: {
		select: { title: 'title', media: 'image' },
		prepare: ({ title, media }) => ({ title: title?.replace(/\*/g, ''), subtitle: 'Promo banner', media }),
	},
})
