import { groq } from 'next-sanity'
import fallbackData from '@@/data/locations.json'
import { sanityFetch, type DynamicFetchOptions } from '@/sanity/lib/live'
import { type StoreLocation } from './location-utils'
import { parseDays } from './store-hours'

export * from './location-utils'

// @sanity-typegen-ignore
const LOCATION_FIELDS = groq`
	_id,
	name,
	storeNumber,
	'slug': slug.current,
	status,
	crossStreets,
	street,
	city,
	state,
	zip,
	region,
	geo,
	phone,
	services,
	orderProvider,
	orderUrl,
	doordash,
	ubereats,
	grubhub,
	googleMapsUrl,
	hours,
	hoursNote,
	image{ ..., asset-> },
	description,
	metaTitle
`

// @sanity-typegen-ignore
const LOCATIONS_QUERY = groq`*[_type == 'location' && defined(slug.current) && status != 'closed']|order(storeNumber asc, name asc){ ${LOCATION_FIELDS} }`

type FallbackRow = (typeof fallbackData)[number] & Record<string, any>

function fromFallback(row: FallbackRow): StoreLocation {
	const r = row as Record<string, any>
	return {
		_id: `fallback-${r.storeNumber || r.slug}`,
		name: r.name,
		storeNumber: r.storeNumber || null,
		slug: r.slug,
		status: r.status || 'open',
		crossStreets: r.crossStreets || null,
		street: r.address?.street || null,
		city: r.address?.city || null,
		state: r.address?.state || 'MI',
		zip: r.address?.zip || null,
		region: r.region || null,
		geo: r.geo?.lat && r.geo?.lng ? r.geo : null,
		phone: r.phone || null,
		services: r.services || [],
		orderProvider: r.orderProvider || (r.orderUrl?.includes('doordash.com') ? 'doordash' : 'paytronix'),
		orderUrl: r.orderUrl || null,
		doordash: r.deliveryLinks?.doordash || null,
		ubereats: r.deliveryLinks?.ubereats || null,
		grubhub: r.deliveryLinks?.grubhub || null,
		googleMapsUrl: r.googleMapsUrl || null,
		hours: (r.hours ?? []).map((h: any) => ({
			days: parseDays(h.days),
			open: h.open || null,
			close: h.close || null,
			closed: !!h.closed,
		})),
		fromFallback: true,
	}
}

export const FALLBACK_LOCATIONS = (fallbackData as FallbackRow[]).map(fromFallback)

export async function getLocations({
	perspective = 'published',
	stega = false,
}: Partial<DynamicFetchOptions> = {}): Promise<StoreLocation[]> {
	'use cache'
	try {
		const { data } = await sanityFetch({
			query: LOCATIONS_QUERY,
			perspective,
			stega,
		})
		const list = (data ?? []) as StoreLocation[]
		if (list.length) return list
	} catch (e) {
		console.warn('[locations] Sanity unavailable, using data/locations.json', (e as Error)?.message)
	}
	return FALLBACK_LOCATIONS
}

export async function getLocation(slugOrNumber: string, opts?: Partial<DynamicFetchOptions>) {
	const all = await getLocations(opts)
	const key = decodeURIComponent(slugOrNumber).replace(/^#/, '').toLowerCase()
	return all.find((l) => l.slug === key || l.storeNumber?.toLowerCase() === key) ?? null
}

