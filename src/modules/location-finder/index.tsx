import { stegaClean } from 'next-sanity'
import { Suspense } from 'react'
import { getLocations, type StoreLocation } from '@/lib/locations'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import type { DynamicFetchOptions } from '@/sanity/lib/live'
import { SectionHeader } from '@/ui/brand/headline'
import StoreCard from '@/ui/locations/store-card'
import StoreFinder from '@/ui/locations/store-finder'

export default async function ({
	eyebrow,
	title,
	intro,
	mode: m,
	limit,
	theme,
	perspective,
	stega,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	mode?: string | null
	limit?: number | null
	theme?: string | null
} & Partial<DynamicFetchOptions> &
	Record<string, any>) {
	const locations = await getLocations({ perspective, stega })
	const mode = stegaClean(m) === 'order' ? 'order' : 'browse'

	return (
		<Module className={cn(themeClass(theme))} {...props}>
			<div className="section space-y-10">
				<SectionHeader as={props.isFirst ? 'h1' : 'h2'} eyebrow={eyebrow} title={title} intro={intro} />
				<div data-reveal>
					<Suspense fallback={<StaticList locations={locations} mode={mode} limit={limit} />}>
						<StoreFinder locations={locations} mode={mode} limit={limit} />
					</Suspense>
				</div>
			</div>
		</Module>
	)
}

/** Prerendered, crawlable list (also what no-JS visitors see). */
function StaticList({ locations, mode, limit }: { locations: StoreLocation[]; mode: 'order' | 'browse'; limit?: number | null }) {
	return (
		<ul className="grid gap-4 text-ink sm:grid-cols-2 lg:grid-cols-3">
			{(limit ? locations.slice(0, limit) : locations).map((store) => (
				<li key={store._id}>
					<StoreCard store={store} mode={mode} />
				</li>
			))}
		</ul>
	)
}
