import type { Metadata } from 'next'
import { groq } from 'next-sanity'
import { BRAND } from '@/lib/brand'
import OrderPicker from '@/ui/order/picker'
import { getLocations } from '../locations/data'
import { FALLBACK_LOCATIONS } from '../locations/stores'

export const metadata: Metadata = {
	title: 'Order Online',
	description:
		'Order Captain Jay’s Fish & Chicken online. Pick your store in Metro Detroit or Grand Rapids and go straight to its menu for pickup or delivery.',
	alternates: { canonical: '/order' },
}

// @sanity-typegen-ignore
const ORDER_PAGE_QUERY = groq`*[_type == 'site'][0]{ orderHeading, orderIntro, phone }`

/** Order online: every store, its own ordering link (Paytronix or DoorDash), all edited in Sanity. */
export default async function Page() {
	return <Cached />
}

async function Cached() {
	'use cache'
	const options = { perspective: 'published', stega: false } as const
	const [locations, site] = await Promise.all([
		getLocations(options).catch(() => FALLBACK_LOCATIONS),
		import('@/sanity/lib/live')
			.then(({ sanityFetch }) => sanityFetch({ query: ORDER_PAGE_QUERY, ...options }))
			.then(({ data }) => data as { orderHeading?: string; orderIntro?: string; phone?: string } | null)
			.catch(() => null),
	])

	return (
		<OrderPicker
			locations={locations}
			fallbackPhone={site?.phone || BRAND.phone}
			heading={site?.orderHeading || 'Order online'}
			intro={site?.orderIntro || 'Pick your Captain Jay’s and we’ll take you straight to its menu.'}
		/>
	)
}
