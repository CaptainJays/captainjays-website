import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutSliderAlt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'

export default defineModule({
	name: 'hero.carousel',
	title: 'Hero (campaign carousel)',
	type: 'object',
	icon: TfiLayoutSliderAlt,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'slides',
			description:
				'Up to 3 campaigns. The first slide’s image loads first, so keep it a photo (it is what Google measures for speed).',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'slide',
					groups: [
						{ name: 'content', default: true },
						{ name: 'media' },
						{ name: 'schedule' },
					],
					fields: [
						defineField({
							name: 'heading',
							description: 'Big headline. Keep it to 2–5 words.',
							type: 'string',
							validation: (Rule) => Rule.required().max(60),
							group: 'content',
						}),
						defineField({
							name: 'text',
							description: 'One short line under the headline',
							type: 'string',
							validation: (Rule) => Rule.max(140),
							group: 'content',
						}),
						defineField({
							name: 'badge',
							description: 'Small red tag, e.g. "New" or "Limited time"',
							type: 'string',
							group: 'content',
						}),
						defineField({
							name: 'ctas',
							title: 'Call-to-actions',
							type: 'array',
							of: [{ type: 'cta' }],
							validation: (Rule) => Rule.max(2),
							group: 'content',
						}),
						defineField({
							name: 'image',
							description: 'Wide photo, at least 2400px wide',
							type: 'image',
							options: { hotspot: true, metadata: ['lqip'] },
							fields: [defineField({ name: 'alt', type: 'string' })],
							validation: (Rule) => Rule.required(),
							group: 'media',
						}),
						defineField({
							name: 'mobileImage',
							description: 'Optional tall crop for phones',
							type: 'image',
							options: { hotspot: true, metadata: ['lqip'] },
							group: 'media',
						}),
						defineField({
							name: 'video',
							description:
								'Optional muted loop (MP4, under 8 MB). The image above is shown until it plays.',
							type: 'file',
							options: { accept: 'video/mp4,video/webm' },
							group: 'media',
						}),
						defineField({
							name: 'layout',
							type: 'string',
							options: {
								list: [
									{ title: 'Full-bleed photo', value: 'photo' },
									{ title: 'Studio shot (white background, food on the right)', value: 'studio' },
								],
								layout: 'radio',
							},
							initialValue: 'photo',
							group: 'media',
						}),
						defineField({
							name: 'tone',
							description: 'Text color over the photo',
							type: 'string',
							options: {
								list: [
									{ title: 'Light text (dark photo)', value: 'light' },
									{ title: 'Dark text (light photo)', value: 'dark' },
								],
								layout: 'radio',
							},
							initialValue: 'light',
							group: 'media',
						}),
						defineField({
							name: 'startAt',
							description: 'Show from (optional)',
							type: 'datetime',
							group: 'schedule',
						}),
						defineField({
							name: 'endAt',
							description: 'Hide after (optional)',
							type: 'datetime',
							group: 'schedule',
						}),
					],
					preview: {
						select: { title: 'heading', subtitle: 'text', media: 'image' },
					},
				}),
			],
			validation: (Rule) => Rule.min(1).max(3),
			group: 'content',
		}),
		defineField({
			name: 'showOrderPills',
			title: 'Show Order Pickup / Delivery pills',
			type: 'boolean',
			initialValue: true,
			group: 'options',
		}),
		defineField({
			name: 'interval',
			title: 'Seconds per slide',
			type: 'number',
			initialValue: 6,
			validation: (Rule) => Rule.min(3).max(15),
			group: 'options',
		}),
	],
	preview: {
		select: { title: 'slides.0.heading', media: 'slides.0.image' },
		prepare: ({ title, media }) => ({
			title,
			subtitle: 'Hero (campaign carousel)',
			media,
		}),
	},
})
