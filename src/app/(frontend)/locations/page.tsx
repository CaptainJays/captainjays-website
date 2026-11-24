import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { Suspense } from 'react'
import { orderUrl } from '@/lib/brand'
import { dev } from '@/lib/env'
import { isFreshMarket } from '@/lib/locations'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import Loading from '@/ui/loading'
import Finder from '@/ui/locations/finder'
import { absoluteUrl, BreadcrumbSchema, JsonLd } from '@/ui/schema'
import { getLocations } from './data'

export const metadata: Metadata = {
	title: 'Locations — Fish & Chicken Near You',
	description:
		'Find a Captain Jay’s Fish & Chicken near you in Detroit, Southfield, Warren, Taylor, Grand Rapids and across Metro Detroit. Hours, directions, EBT Fresh Markets and online ordering for every store.',
	alternates: { canonical: '/locations' },
}

export default async function Page({ searchParams }: PageProps<'/locations'>) {
	const { isEnabled } = await draftMode()
	if (isEnabled || dev) {
		return (
			<Suspense fallback={<Loading className="section" />}>
				<Dynamic searchParams={searchParams} />
			</Suspense>
		)
	}
	return (
		<Suspense fallback={<Cached perspective="published" stega={false} />}>
			<WithFilter searchParams={searchParams} options={{ perspective: 'published', stega: false }} />
		</Suspense>
	)
}

async function Dynamic({ searchParams }: Pick<PageProps<'/locations'>, 'searchParams'>) {
	const options = await getDynamicFetchOptions()
	return <WithFilter searchParams={searchParams} options={options} />
}

async function WithFilter({
	searchParams,
	options,
}: Pick<PageProps<'/locations'>, 'searchParams'> & { options: DynamicFetchOptions }) {
	const { ebt, fresh } = await searchParams
	const filter = ebt ? 'ebt' : fresh ? 'fresh' : 'all'
	return <Cached {...options} filter={filter} />
}

async function Cached({
	filter = 'all',
	...options
}: DynamicFetchOptions & { filter?: 'all' | 'ebt' | 'fresh' }) {
	'use cache'
	const [locations, site] = await Promise.all([
		getLocations(options),
		getSite({ perspective: 'published', stega: false }),
	])
	const cities = new Set(locations.map((l) => l.city)).size
	const markets = locations.filter(isFreshMarket).length

	return (
		<>
			<header className="bg-navy on-dark text-white">
				<div className="section space-y-4 pt-10 pb-10 md:pt-14 md:pb-12">
					<h1 className="h0">Find a Captain Jay’s</h1>
					<p className="lede text-white/85">
						{locations.length} stores in {cities} cities across Metro Detroit and Grand Rapids
						{markets > 0 && `, including ${markets} Fresh Markets`}. Search by city or ZIP, or use your
						location.
					</p>
				</div>
			</header>

			<Finder
				key={filter}
				locations={locations}
				fallbackOrderUrl={orderUrl(site)}
				variant="full"
				initialFilter={filter}
			/>

			<BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'Locations', path: '/locations' }]} />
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
					})),
				}}
			/>
		</>
	)
}
