import { defineArrayMember, defineField } from 'sanity'
import { PiSparkleDuotone } from 'react-icons/pi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import themeField from '@/sanity/schemaTypes/fragments/theme'

export default defineModule({
	name: 'hero.brand',
	title: 'Hero (brand, animated)',
	type: 'object',
	icon: PiSparkleDuotone,
	groups: [{ name: 'content', default: true }, { name: 'media' }, { name: 'options' }],
	fields: [
		defineField({ name: 'eyebrow', type: 'string', group: 'content' }),
		defineField({
			name: 'title',
			type: 'text',
			rows: 3,
			description: 'Big headline. New lines are kept. Wrap words in *asterisks* to highlight them in gold.',
			group: 'content',
		}),
		defineField({ name: 'subtitle', type: 'text', rows: 3, group: 'content' }),
		defineField({
			name: 'ctas',
			title: 'Buttons',
			type: 'array',
			of: [{ type: 'cta' }],
			group: 'content',
		}),
		defineField({
			name: 'showStoreSearch',
			title: 'Show "find a store" search',
			type: 'boolean',
			initialValue: true,
			group: 'content',
		}),
		defineField({
			name: 'badges',
			type: 'array',
			description: 'Small proof points under the buttons, e.g. "Since 2003", "32 stores"',
			of: [{ type: 'string' }],
			group: 'content',
		}),
		defineField({
			name: 'sticker',
			type: 'string',
			description: 'Text on the spinning round sticker, e.g. "YOU BUY • WE FRY •"',
			initialValue: 'YOU BUY • WE FRY • SINCE 2003 • ',
			group: 'content',
		}),
		defineField({
			name: 'image',
			title: 'Hero food image',
			type: 'image',
			description: 'Best as a transparent PNG/WebP cut-out. It floats and tilts in 3D.',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
			group: 'media',
		}),
		defineField({
			name: 'floatingItems',
			type: 'array',
			description: 'Small cut-outs that float around the hero image',
			of: [
				defineArrayMember({
					type: 'image',
					options: { hotspot: true },
					fields: [defineField({ name: 'alt', type: 'string' })],
				}),
			],
			validation: (Rule) => Rule.max(4),
			group: 'media',
		}),
		defineField({
			name: 'background',
			title: 'Background photo',
			type: 'image',
			description: 'Optional. Gets a brand color overlay so text stays readable.',
			options: { hotspot: true, metadata: ['lqip'] },
			group: 'media',
		}),
		themeField('blue'),
	],
	preview: {
		select: { title: 'title', media: 'image' },
		prepare: ({ title, media }) => ({
			title: title?.replace(/\*/g, ''),
			subtitle: 'Hero (brand)',
			media,
		}),
	},
})
