import { defineArrayMember, defineField, defineType } from 'sanity'
import { PiStorefrontDuotone } from 'react-icons/pi'
import { SERVICES } from '@/lib/location-utils'


export default defineType({
	name: 'location',
	title: 'Location',
	type: 'document',
	icon: PiStorefrontDuotone,
	groups: [
		{ name: 'store', title: 'Store', default: true },
		{ name: 'ordering', title: 'Ordering' },
		{ name: 'hours', title: 'Hours' },
		{ name: 'media', title: 'Photos' },
		{ name: 'seo', title: 'SEO' },
	],
	fieldsets: [
		{ name: 'address', title: 'Address', options: { columns: 2 } },
		{ name: 'delivery', title: 'Delivery apps', options: { columns: 3, collapsible: true } },
	],
	fields: [
		defineField({
			name: 'name',
			type: 'string',
			description: 'e.g. "Captain Jay\'s 7 Mile & Van Dyke"',
			validation: (Rule) => Rule.required(),
			group: 'store',
		}),
		defineField({
			name: 'storeNumber',
			type: 'string',
			description: 'Internal store number, e.g. 106. Also powers short links like /order/106',
			group: 'store',
		}),
		defineField({
			name: 'slug',
			type: 'slug',
			description: 'Page URL: /locations/<slug>',
			options: { source: 'name' },
			validation: (Rule) => Rule.required(),
			group: 'store',
		}),
		defineField({
			name: 'status',
			type: 'string',
			options: {
				list: [
					{ title: 'Open', value: 'open' },
					{ title: 'Coming soon', value: 'coming-soon' },
					{ title: 'Temporarily closed', value: 'temporarily-closed' },
					{ title: 'Closed (hide)', value: 'closed' },
				],
				layout: 'radio',
				direction: 'horizontal',
			},
			initialValue: 'open',
			group: 'store',
		}),
		defineField({
			name: 'crossStreets',
			type: 'string',
			description: 'How locals know it, e.g. "7 Mile & Van Dyke"',
			group: 'store',
		}),
		defineField({ name: 'street', type: 'string', fieldset: 'address', group: 'store' }),
		defineField({ name: 'city', type: 'string', fieldset: 'address', group: 'store' }),
		defineField({
			name: 'state',
			type: 'string',
			initialValue: 'MI',
			fieldset: 'address',
			group: 'store',
		}),
		defineField({ name: 'zip', title: 'ZIP', type: 'string', fieldset: 'address', group: 'store' }),
		defineField({
			name: 'region',
			type: 'string',
			description: 'Groups stores in the finder, e.g. "Detroit", "Grand Rapids"',
			group: 'store',
		}),
		defineField({
			name: 'geo',
			title: 'Map coordinates',
			type: 'object',
			description: 'Used for "nearest store" and the map. Right-click the pin in Google Maps to copy.',
			options: { columns: 2 },
			fields: [
				defineField({ name: 'lat', title: 'Latitude', type: 'number' }),
				defineField({ name: 'lng', title: 'Longitude', type: 'number' }),
			],
			group: 'store',
		}),
		defineField({ name: 'phone', type: 'string', group: 'store' }),
		defineField({
			name: 'services',
			type: 'array',
			of: [{ type: 'string' }],
			options: { list: SERVICES, layout: 'grid' },
			group: 'store',
		}),
		defineField({
			name: 'orderProvider',
			title: 'Where "Order now" goes',
			type: 'string',
			options: {
				list: [
					{ title: 'Captain Jay\'s online ordering (Paytronix)', value: 'paytronix' },
					{ title: 'DoorDash store page', value: 'doordash' },
					{ title: 'Other link', value: 'other' },
				],
				layout: 'radio',
			},
			initialValue: 'paytronix',
			group: 'ordering',
		}),
		defineField({
			name: 'orderUrl',
			title: 'Online order link',
			type: 'url',
			description:
				'This store\'s direct ordering page (its Paytronix page, or its exact DoorDash store page). Every "Order now" button for this store goes here.',
			validation: (Rule) => Rule.uri({ scheme: ['https', 'http'] }),
			group: 'ordering',
		}),
		defineField({ name: 'doordash', title: 'DoorDash', type: 'url', fieldset: 'delivery', group: 'ordering' }),
		defineField({ name: 'ubereats', title: 'Uber Eats', type: 'url', fieldset: 'delivery', group: 'ordering' }),
		defineField({ name: 'grubhub', title: 'Grubhub', type: 'url', fieldset: 'delivery', group: 'ordering' }),
		defineField({
			name: 'googleMapsUrl',
			title: 'Google Maps / Business Profile link',
			type: 'url',
			group: 'ordering',
		}),
		defineField({
			name: 'hours',
			type: 'array',
			description: 'Add one row per day group. Use 24h time like 10:30 and 23:00. Past midnight is fine (e.g. 01:00).',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'hoursRow',
					fields: [
						defineField({
							name: 'days',
							type: 'array',
							of: [{ type: 'string' }],
							options: {
								list: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
								layout: 'grid',
							},
						}),
						defineField({ name: 'open', type: 'string', placeholder: '10:30' }),
						defineField({ name: 'close', type: 'string', placeholder: '23:00' }),
						defineField({ name: 'closed', type: 'boolean', description: 'Closed all day' }),
					],
					preview: {
						select: { days: 'days', open: 'open', close: 'close', closed: 'closed' },
						prepare: ({ days, open, close, closed }) => ({
							title: (days ?? []).join(', '),
							subtitle: closed ? 'Closed' : `${open ?? '?'} – ${close ?? '?'}`,
						}),
					},
				}),
			],
			group: 'hours',
		}),
		defineField({
			name: 'hoursNote',
			type: 'string',
			description: 'e.g. "Holiday hours may vary"',
			group: 'hours',
		}),
		defineField({
			name: 'image',
			title: 'Storefront photo',
			type: 'image',
			options: { hotspot: true, metadata: ['lqip'] },
			fields: [defineField({ name: 'alt', type: 'string' })],
			group: 'media',
		}),
		defineField({
			name: 'description',
			type: 'text',
			rows: 3,
			description: 'A short local intro for the store page (helps local SEO). Mention neighborhood, landmarks, specialties.',
			group: 'seo',
		}),
		defineField({
			name: 'metaTitle',
			type: 'string',
			description: 'Optional. Defaults to "Captain Jay\'s <City> – Fish & Chicken near <street>"',
			group: 'seo',
		}),
	],
	orderings: [
		{ title: 'Store number', name: 'storeNumber', by: [{ field: 'storeNumber', direction: 'asc' }] },
		{ title: 'City', name: 'city', by: [{ field: 'city', direction: 'asc' }] },
	],
	preview: {
		select: {
			name: 'name',
			storeNumber: 'storeNumber',
			city: 'city',
			street: 'street',
			status: 'status',
			orderUrl: 'orderUrl',
			media: 'image',
		},
		prepare: ({ name, storeNumber, city, street, status, orderUrl, media }) => ({
			title: [storeNumber && `#${storeNumber}`, name].filter(Boolean).join(' '),
			subtitle: [
				[street, city].filter(Boolean).join(', '),
				status && status !== 'open' ? status : null,
				!orderUrl ? '⚠ no order link' : null,
			]
				.filter(Boolean)
				.join(' · '),
			media,
		}),
	},
})
