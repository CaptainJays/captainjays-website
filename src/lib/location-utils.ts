import type { HoursRow } from './store-hours'

export const SERVICES = [
	{ title: 'Carryout', value: 'carryout' },
	{ title: 'Online ordering', value: 'online-ordering' },
	{ title: 'Delivery', value: 'delivery' },
	{ title: 'Fresh market (buy raw)', value: 'fresh-market' },
	{ title: 'You Buy, We Fry', value: 'you-buy-we-fry' },
	{ title: 'Catering', value: 'catering' },
	{ title: 'Dine-in', value: 'dine-in' },
	{ title: 'Drive-thru', value: 'drive-thru' },
]

/** The legacy Paytronix store picker, only used when a store has no direct link yet. */
export const LEGACY_ORDER_PICKER = 'https://captainjays.orderexperience.net/locations'

export type StoreLocation = {
	_id: string
	name: string
	storeNumber?: string | null
	slug: string
	status?: 'open' | 'coming-soon' | 'temporarily-closed' | 'closed' | null
	crossStreets?: string | null
	street?: string | null
	city?: string | null
	state?: string | null
	zip?: string | null
	region?: string | null
	geo?: { lat?: number | null; lng?: number | null } | null
	phone?: string | null
	services?: string[] | null
	orderProvider?: 'paytronix' | 'doordash' | 'other' | null
	orderUrl?: string | null
	doordash?: string | null
	ubereats?: string | null
	grubhub?: string | null
	googleMapsUrl?: string | null
	hours?: HoursRow[] | null
	hoursNote?: string | null
	image?: any
	description?: string | null
	metaTitle?: string | null
	/** true when the store came from data/locations.json (Sanity has no locations yet) */
	fromFallback?: boolean
}

/* display helpers */

export const orderHref = (l: Pick<StoreLocation, 'orderUrl' | 'orderProvider' | 'doordash'>) =>
	l.orderUrl || (l.orderProvider === 'doordash' && l.doordash) || LEGACY_ORDER_PICKER

export const orderLabel = (l: Pick<StoreLocation, 'orderProvider' | 'orderUrl'>) =>
	l.orderProvider === 'doordash' ? 'Order on DoorDash' : 'Order now'

export const addressLine = (l: StoreLocation) =>
	[l.street, [l.city, [l.state, l.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ')]
		.filter(Boolean)
		.join(', ')

export const directionsHref = (l: StoreLocation) => {
	if (l.googleMapsUrl) return l.googleMapsUrl
	const q =
		l.geo?.lat && l.geo?.lng
			? `${l.geo.lat},${l.geo.lng}`
			: `Captain Jay's Fish & Chicken ${l.street || l.crossStreets || ''} ${l.city || ''} ${l.state || ''}`
	return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}

export const telHref = (phone?: string | null) => (phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined)

export const locationPath = (l: Pick<StoreLocation, 'slug'>) => `/locations/${l.slug}`
