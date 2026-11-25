import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { Suspense } from 'react'
import { BRAND, orderUrl } from '@/lib/brand'
import { dev } from '@/lib/env'
import { addressLine } from '@/lib/locations'
import type { DynamicFetchOptions } from '@/sanity/lib/live'
import Explorer from '@/ui/locations/explorer'
import { absoluteUrl, BreadcrumbSchema, JsonLd } from '@/ui/schema'
import { getLocations } from './data'
import { FALLBACK_LOCATIONS } from './stores'

export const metadata: Metadata = {
	title: 'Locations — Fish & Chicken Near You',
	description:
		'Find a Captain Jay’s Fish & Chicken near you in Detroit, Southfield, Warren, Taylor, Grand Rapids and across Metro Detroit. Search by store name, street, city, ZIP or store number for hours, directions and online ordering.',
	alternates: { canonical: '/locations' },
}

export default async function Page({ searchParams }: PageProps<'/locations'>) {
	const { isEnabled } = await draftMode()
	return (
		<Suspense fallback={<Cached perspective="published" stega={false} />}>
			<WithFilter searchParams={searchParams} draft={isEnabled || dev} />
		</Suspense>
	)
}

async function WithFilter({
	searchParams,
	draft,
}: Pick<PageProps<'/locations'>, 'searchParams'> & { draft: boolean }) {
	const [{ ebt, fresh }, options] = await Promise.all([
		searchParams,
		draft
			? dynamicOptions()
			: ({ perspective: 'published', stega: false } as const),
	])
	const feature = ebt ? 'ebt' : fresh ? 'fresh' : null
	return <Cached {...options} feature={feature} />
}

/** Draft/stega options, or published when Sanity isn't configured. */
async function dynamicOptions(): Promise<DynamicFetchOptions> {
	try {
		const { getDynamicFetchOptions } = await import('@/sanity/lib/live')
		return await getDynamicFetchOptions()
	} catch {
		return { perspective: 'published', stega: false }
	}
}

async function Cached({
	feature = null,
	...options
}: DynamicFetchOptions & { feature?: 'ebt' | 'fresh' | null }) {
	'use cache'
	const [locations, siteOrderUrl] = await Promise.all([
		getLocations(options).catch(() => FALLBACK_LOCATIONS),
		import('@/sanity/lib/queries')
			.then(({ getSite }) =>
				getSite({ perspective: 'published', stega: false }),
			)
			.then((site) => orderUrl(site))
			.catch(() => BRAND.orderUrl),
	])

	return (
		<>
			<Explorer
				key={feature ?? 'all'}
				locations={locations}
				fallbackOrderUrl={siteOrderUrl}
				fallbackPhone={BRAND.phone}
				initialFeature={feature}
			/>

			<BreadcrumbSchema
				items={[
					{ name: 'Home', path: '/' },
					{ name: 'Locations', path: '/locations' },
				]}
			/>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'ItemList',
					name: 'Captain Jay’s Fish & Chicken locations',
					itemListElement: locations.map((l, i) => ({
						'@type': 'ListItem',
						position: i + 1,
						url: absoluteUrl(`/locations/${l.slug}`),
						name: `Captain Jay’s ${l.title}, ${l.city}`,
						description: addressLine(l),
					})),
				}}
			/>
		</>
	)
}
