import { defineArrayMember, defineField } from 'sanity'
import { TfiLayoutMediaCenterAlt } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.hero',
	title: 'Homepage hero',
	type: 'object',
	icon: TfiLayoutMediaCenterAlt,
	groups: [{ name: 'content', default: true }, { name: 'options' }],
	fields: [
		defineField({
			name: 'heading',
			description: 'Short and loud. Shown in capitals on a gold highlight.',
			type: 'string',
			validation: (Rule) => Rule.required().max(48),
			group: 'content',
		}),
		defineField({ name: 'text', type: 'string', group: 'content' }),
		defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1), group: 'content' }),
		photo('image', { description: 'Full-bleed photo, at least 2400px wide.', validation: (Rule: any) => Rule.required(), group: 'content' }),
		photo('mobileImage', { description: 'Optional portrait crop for phones.', group: 'content' }),
		defineField({
			name: 'muxVideo',
			title: 'Background video (Mux, recommended)',
			description: 'Optional silent loop behind the text, streamed from Mux in full quality. It does not use the Sanity bandwidth quota. The photo above is shown while it loads, so use a frame from the video. Used instead of the file below when set.',
			type: 'mux.video',
			group: 'content',
		}),
		defineField({
			name: 'video',
			title: 'Background video file (fallback)',
			description: 'Used only when no Mux video is set above. MP4, 1080p, under 8 MB. Every visitor downloads it from the Sanity CDN, which counts against the Sanity bandwidth quota.',
			type: 'file',
			options: { accept: 'video/mp4,video/webm' },
			group: 'content',
		}),
		defineField({
			name: 'graphics',
			title: 'Extra slides (finished graphics)',
			description: 'Campaign artwork with the words already in it, e.g. a square promo. Shown whole, never cropped, after the main slide.',
			type: 'array',
			group: 'content',
			validation: (Rule) => Rule.max(4),
			of: [
				defineArrayMember({
					name: 'heroGraphic',
					type: 'object',
					fields: [
						photo('image', {
							description: 'Square or landscape artwork. With a video below, this is the still shown while the video loads (use a frame from it).',
							validation: (Rule: any) => Rule.required(),
						}),
						defineField({
							name: 'muxVideo',
							title: 'Video (Mux, recommended)',
							description: 'Streams from Mux in the right size for each screen, full length and sharp, and does not use the Sanity bandwidth quota. Used instead of the file below when set.',
							type: 'mux.video',
						}),
						defineField({
							name: 'video',
							title: 'Video file (fallback)',
							description: 'Fills the whole slide instead of the artwork, plays once from the start each time the slide comes up, and the slide moves on when it ends. MP4, 1080p, silent.',
							type: 'file',
							options: { accept: 'video/mp4,video/webm' },
						}),
						defineField({
							name: 'seconds',
							title: 'Seconds on screen (video)',
							description: 'Leave empty to play the whole video before the next slide. A number cuts the video there and moves on.',
							type: 'number',
							validation: (Rule) => Rule.min(3).max(120),
						}),
						defineField({
							name: 'background',
							description: 'Fill behind the artwork, matching its own background (hex, e.g. #ffffff).',
							type: 'string',
							initialValue: '#ffffff',
							validation: (Rule) => Rule.regex(/^#[0-9a-fA-F]{6}$/, { name: 'hex colour' }),
						}),
						defineField({
							name: 'heading',
							description: 'Short line above the button, e.g. "Always fresh". Video slides only.',
							type: 'string',
						}),
						defineField({ name: 'ctas', title: 'Button', type: 'array', of: [{ type: 'cta' }], validation: (Rule) => Rule.max(1) }),
					],
					preview: { select: { title: 'image.alt', media: 'image' }, prepare: ({ title, media }) => ({ title: title || 'Graphic slide', media }) },
				}),
			],
		}),
		defineField({
			name: 'sticker',
			description: 'Optional tag, e.g. “Limited time!”',
			type: 'string',
			validation: (Rule) => Rule.max(20),
			group: 'options',
		}),
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Homepage hero', media }),
	},
})
