import { groq } from 'next-sanity'
import type { HoursRow, LocationSummary } from '@/lib/locations'
import { MENU_ITEM_FRAGMENT } from '@/sanity/lib/fragments'
import type { DynamicFetchOptions } from '@/sanity/lib/live'
import { LOCATION_SUMMARY_FRAGMENT } from '@/sanity/lib/location-queries'
import type { MenuItemCard } from '@/ui/menu-card'
import { FALLBACK_LOCATIONS } from './stores'

export type LocationDetail = LocationSummary & {
	services?: string[] | null
	hours?: HoursRow[] | null
	hoursNote?: string | null
	image?: any
	about?: string | null
	faqs?: { _key: string; question?: string; answer?: string }[] | null
}

// @sanity-typegen-ignore
const LOCATIONS_QUERY = groq`
	*[_type == 'location' && defined(slug.current)]|order(city asc, title asc){ ${LOCATION_SUMMARY_FRAGMENT} }
`

// @sanity-typegen-ignore
const LOCATION_QUERY = groq`{
	'location': *[_type == 'location' && slug.current == $slug][0]{
		${LOCATION_SUMMARY_FRAGMENT},
		storeNumber,
		services,
		hoursNote,
		image{ ..., asset-> },
		about,
		faqs
	},
	'all': *[_type == 'location' && defined(slug.current)]{ ${LOCATION_SUMMARY_FRAGMENT} },
	'favorites': *[_type == 'menu.item' && featured == true]|order(sortOrder asc)[0...4]{ ${MENU_ITEM_FRAGMENT} }
}`

/** Sanity locations, or the built-in store list when Sanity is unreachable or empty. */
export async function getLocations(options: DynamicFetchOptions) {
	'use cache'
	try {
		const { sanityFetch } = await import('@/sanity/lib/live')
		const { data } = await sanityFetch({ query: LOCATIONS_QUERY, ...options })
		if (Array.isArray(data) && data.length) return data as LocationSummary[]
	} catch (error) {
		console.warn(
			'[locations] Sanity fetch failed, using built-in stores',
			error,
		)
	}
	return FALLBACK_LOCATIONS
}

export async function getLocation({
	slug,
	...options
}: { slug: string } & DynamicFetchOptions) {
	'use cache'
	type Result = {
		location: LocationDetail | null
		all: LocationSummary[]
		favorites: MenuItemCard[]
	}
	let data: Result | null = null
	try {
		const { sanityFetch } = await import('@/sanity/lib/live')
		data = (
			await sanityFetch({ query: LOCATION_QUERY, params: { slug }, ...options })
		).data as Result
	} catch (error) {
		console.warn(
			'[locations] Sanity fetch failed, using built-in stores',
			error,
		)
	}
	if (data?.location) return data
	return {
		location:
			(FALLBACK_LOCATIONS.find((l) => l.slug === slug) as
				LocationDetail | undefined) ?? null,
		all: data?.all?.length ? data.all : FALLBACK_LOCATIONS,
		favorites: data?.favorites ?? [],
	} satisfies Result
}
