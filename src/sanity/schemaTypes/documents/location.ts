import { defineArrayMember, defineField, defineType } from 'sanity'
import { PinIcon } from '@sanity/icons/Pin'

export const DAYS = [
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
	'Sunday',
] as const

export default defineType({
	name: 'location',
	title: 'Location',
	type: 'document',
	icon: PinIcon,
	groups: [
		{ name: 'store', default: true },
		{ name: 'hours' },
		{ name: 'content' },
	],
	fields: [
		defineField({
			name: 'title',
			description:
				'Short store name, usually the cross streets (e.g. "Greenfield & Joy Rd")',
			type: 'string',
			validation: (Rule) => Rule.required(),
			group: 'store',
		}),
		defineField({
			name: 'slug',
			description: 'URL: /locations/<slug>',
			type: 'slug',
			options: {
				source: (doc: any) => `${doc.city ?? ''} ${doc.title ?? ''}`,
				maxLength: 80,
			},
			validation: (Rule) => Rule.required(),
			group: 'store',
		}),
		defineField({ name: 'storeNumber', type: 'string', group: 'store' }),
		defineField({
			name: 'address',
			title: 'Street address',
			type: 'string',
			validation: (Rule) => Rule.required(),
			group: 'store',
		}),
		defineField({
			name: 'city',
			type: 'string',
			validation: (Rule) => Rule.required(),
			group: 'store',
		}),
		defineField({
			name: 'state',
			type: 'string',
			initialValue: 'MI',
			group: 'store',
		}),
		defineField({ name: 'zip', type: 'string', group: 'store' }),
		defineField({ name: 'phone', type: 'string', group: 'store' }),
		defineField({
			name: 'geo',
			title: 'Map coordinates',
			type: 'object',
			options: { columns: 2 },
			fields: [
				defineField({ name: 'lat', type: 'number' }),
				defineField({ name: 'lng', type: 'number' }),
			],
			group: 'store',
		}),
		defineField({
			name: 'formats',
			description: 'What this store is',
			type: 'array',
			of: [{ type: 'string' }],
			options: {
				list: [
					{ title: 'Fried restaurant', value: 'fried' },
					{ title: 'Fresh Market (You Buy, We Fry)', value: 'fresh-market' },
				],
				layout: 'grid',
			},
			initialValue: ['fried'],
			group: 'store',
		}),
		defineField({
			name: 'ebt',
			title: 'Accepts EBT',
			type: 'boolean',
			initialValue: false,
			group: 'store',
		}),
		defineField({
			name: 'orderUrl',
			title: 'Online ordering URL',
			description:
				'Where “Order here” on /order sends customers: this store’s Captain Jay’s online ordering (Paytronix) menu link, or its DoorDash page for stores without Paytronix.',
			type: 'url',
			group: 'store',
		}),
		defineField({
			name: 'orderProvider',
			title: 'Ordering provider',
			description: 'Sets the button label on /order. DoorDash links open in a new tab.',
			type: 'string',
			options: {
				list: [
					{ title: 'Captain Jay’s online ordering (Paytronix)', value: 'paytronix' },
					{ title: 'DoorDash', value: 'doordash' },
					{ title: 'Other', value: 'other' },
				],
				layout: 'radio',
			},
			initialValue: 'paytronix',
			group: 'store',
		}),
		defineField({
			name: 'acceptingOnlineOrders',
			type: 'boolean',
			initialValue: true,
			group: 'store',
		}),
		defineField({
			name: 'services',
			type: 'array',
			of: [{ type: 'string' }],
			options: {
				list: [
					{ title: 'Pickup', value: 'pickup' },
					{ title: 'Delivery', value: 'delivery' },
					{ title: 'Catering', value: 'catering' },
					{ title: 'Mini mart / groceries', value: 'mini-mart' },
					{ title: 'Rewards', value: 'rewards' },
				],
				layout: 'grid',
			},
			group: 'store',
		}),
		defineField({
			name: 'hours',
			description:
				'Group days that share the same hours. 24h time, e.g. 10:00 and 01:00.',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'hoursRow',
					fields: [
						defineField({
							name: 'days',
							type: 'array',
							of: [{ type: 'string' }],
							options: { list: [...DAYS], layout: 'grid' },
						}),
						defineField({ name: 'opens', type: 'string', placeholder: '10:00' }),
						defineField({
							name: 'closes',
							type: 'string',
							placeholder: '01:00',
						}),
						defineField({ name: 'closed', type: 'boolean', initialValue: false }),
					],
					preview: {
						select: {
							days: 'days',
							opens: 'opens',
							closes: 'closes',
							closed: 'closed',
						},
						prepare: ({ days, opens, closes, closed }) => ({
							title: (days ?? []).map((d: string) => d.slice(0, 3)).join(', '),
							subtitle: closed ? 'Closed' : `${opens ?? '?'} – ${closes ?? '?'}`,
						}),
					},
				}),
			],
			group: 'hours',
		}),
		defineField({
			name: 'hoursNote',
			description: 'e.g. "Holiday hours may vary"',
			type: 'string',
			group: 'hours',
		}),
		defineField({
			name: 'image',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
			group: 'content',
		}),
		defineField({
			name: 'about',
			title: 'About this store',
			description: 'A short local paragraph (helps local search)',
			type: 'text',
			rows: 4,
			group: 'content',
		}),
		defineField({
			name: 'faqs',
			title: 'FAQs',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'faq',
					fields: [
						defineField({ name: 'question', type: 'string' }),
						defineField({ name: 'answer', type: 'text', rows: 3 }),
					],
				}),
			],
			group: 'content',
		}),
	],
	orderings: [
		{
			title: 'City',
			name: 'city',
			by: [
				{ field: 'city', direction: 'asc' },
				{ field: 'title', direction: 'asc' },
			],
		},
		{
			title: 'Store #',
			name: 'storeNumber',
			by: [{ field: 'storeNumber', direction: 'asc' }],
		},
	],
	preview: {
		select: {
			title: 'title',
			city: 'city',
			storeNumber: 'storeNumber',
			formats: 'formats',
			media: 'image',
		},
		prepare: ({ title, city, storeNumber, formats, media }) => ({
			title: `${title}${city ? ` — ${city}` : ''}`,
			subtitle: [
				storeNumber && `#${storeNumber}`,
				formats?.includes('fresh-market') && 'Fresh Market',
			]
				.filter(Boolean)
				.join(' · '),
			media,
		}),
	},
})
