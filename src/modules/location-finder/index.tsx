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
import Photo from '@/ui/brand/photo'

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

	const finder = (
		<Suspense fallback={<StaticList locations={locations} mode={mode} limit={limit} />}>
			<StoreFinder locations={locations} mode={mode} limit={limit} />
		</Suspense>
	)

	if (props.isFirst)
		return (
			<Module className={cn(themeClass(theme))} {...props}>
				<div className="relative isolate overflow-hidden bg-navy text-white">
					<div aria-hidden className="photo-drift absolute inset-0 -z-10">
						<Photo name="banner" eager sizes="100vw" imgClassName="hero-kenburns object-[70%_60%]" />
					</div>
					<div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/40" />
					<div aria-hidden className="glow-orb -bottom-60 -left-40" />
					<div className="section pt-16 pb-36 md:pt-24 md:pb-44 [--accent:var(--color-gold)]">
						<SectionHeader as="h1" align="left" eyebrow={eyebrow} title={title} intro={intro} className="[&_h1]:h0" />
					</div>
				</div>
				<div className="section relative z-1 -mt-28 pt-0 md:-mt-32 md:pt-0">
					<div data-reveal className="rounded-(--radius-card) bg-white/70 p-4 shadow-2xl ring-1 ring-black/5 backdrop-blur-xl max-sm:-mx-2 max-sm:p-3 md:p-8">
						{finder}
					</div>
				</div>
			</Module>
		)

	return (
		<Module className={cn(themeClass(theme))} {...props}>
			<div className="section space-y-10">
				<SectionHeader as={props.isFirst ? 'h1' : 'h2'} eyebrow={eyebrow} title={title} intro={intro} />
				<div data-reveal>{finder}</div>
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
