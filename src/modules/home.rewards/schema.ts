import { defineField } from 'sanity'
import { TfiMobile } from 'react-icons/tfi'
import defineModule from '@/sanity/schemaTypes/fragments/define-module'
import { photo } from '@/sanity/schemaTypes/fragments/home-fields'

export default defineModule({
	name: 'home.rewards',
	title: 'App band (rewards)',
	type: 'object',
	icon: TfiMobile,
	groups: [{ name: 'content', default: true }],
	fields: [
		photo('bigImage', {
			title: 'Phone',
			description: 'The app on a phone, cut out (PNG with a transparent background). It breaks out of the top of the blue band.',
			validation: (Rule: any) => Rule.required(),
			group: 'content',
		}),
		defineField({ name: 'heading', type: 'string', validation: (Rule) => Rule.required(), group: 'content' }),
		defineField({ name: 'text', type: 'text', rows: 3, group: 'content' }),
		defineField({
			name: 'ctas',
			title: 'Link',
			description: 'Shown as a text link under the store buttons. The App Store and Google Play buttons come from Site settings.',
			type: 'array',
			of: [{ type: 'cta' }],
			validation: (Rule) => Rule.max(1),
			group: 'content',
		}),
		photo('qr', {
			title: 'QR code',
			description: 'Shown beside the store buttons on tablet and desktop (hidden on phones). Square PNG with a white border.',
			group: 'content',
		}),
		defineField({ name: 'qrLabel', title: 'QR code label', type: 'string', initialValue: 'Scan this QR code to get the app', group: 'content' }),
	],
	preview: {
		select: { title: 'heading', media: 'bigImage' },
		prepare: ({ title, media }) => ({ title, subtitle: 'App band', media }),
	},
})
