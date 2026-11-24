import { stegaClean } from 'next-sanity'
import { orderUrl } from '@/lib/brand'
import type { LocationSummary } from '@/lib/locations'
import { Module } from '@/modules'
import { getSite } from '@/sanity/lib/queries'
import Finder from '@/ui/locations/finder'

export default async function ({
	heading,
	text,
	locations = [],
	...props
}: {
	heading?: string
	text?: string
	locations?: LocationSummary[]
	_key?: string
	_type?: string
}) {
	const site = await getSite({ perspective: 'published', stega: false })

	return (
		<Module className="bg-mist text-navy" {...props}>
			<div className="section grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
				<header className="space-y-4">
					{heading && <h2 className="h1">{heading}</h2>}
					{text && <p className="lede">{text}</p>}
					<p className="text-navy/70 text-sm font-semibold">
						{locations.length} stores across Metro Detroit &amp; Grand Rapids
					</p>
				</header>
				<Finder
					locations={stegaClean(locations)}
					fallbackOrderUrl={orderUrl(site)}
				/>
			</div>
		</Module>
	)
}
