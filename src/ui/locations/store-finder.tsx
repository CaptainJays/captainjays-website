'use client'

import { useQueryState } from 'nuqs'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { PiCrosshairBold, PiMagnifyingGlassBold, PiSpinnerGapBold } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { orderHref, type StoreLocation } from '@/lib/location-utils'
import { openState } from '@/lib/store-hours'
import OpenBadge from './open-badge'
import { saveStore, useSavedStore } from './saved-store'
import StoreCard from './store-card'

function milesBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
	const R = 3958.8
	const dLat = ((b.lat - a.lat) * Math.PI) / 180
	const dLng = ((b.lng - a.lng) * Math.PI) / 180
	const s =
		Math.sin(dLat / 2) ** 2 +
		Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
	return 2 * R * Math.asin(Math.sqrt(s))
}

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9#]+/g, ' ').trim()

export default function StoreFinder({
	locations,
	mode = 'browse',
	limit,
}: {
	locations: StoreLocation[]
	mode?: 'order' | 'browse'
	limit?: number | null
}) {
	const [q, setQ] = useQueryState('q', { defaultValue: '', throttleMs: 200 })
	const [region, setRegion] = useState<string | null>(null)
	const [openNow, setOpenNow] = useState(false)
	const [here, setHere] = useState<{ lat: number; lng: number } | null>(null)
	const [locating, setLocating] = useState(false)
	const [geoError, setGeoError] = useState<string | null>(null)
	const saved = useSavedStore()

	const regions = useMemo(
		() => [...new Set(locations.map((l) => l.region).filter(Boolean))] as string[],
		[locations],
	)
	const hasHours = locations.some((l) => l.hours?.length)
	const hasGeo = locations.some((l) => l.geo?.lat && l.geo?.lng)

	const results = useMemo(() => {
		const terms = normalize(q).split(' ').filter(Boolean)
		let list = locations
			.filter((l) => !region || l.region === region)
			.filter((l) => {
				if (!terms.length) return true
				const hay = normalize(
					[l.name, l.crossStreets, l.street, l.city, l.zip, l.storeNumber, l.storeNumber && `#${l.storeNumber}`, l.region].join(' '),
				)
				return terms.every((t) => hay.includes(t.replace(/^#/, '')))
			})
			.filter((l) => !openNow || openState(l.hours).state === 'open')
			.map((l) => ({
				store: l,
				distance: here && l.geo?.lat && l.geo?.lng ? milesBetween(here, { lat: l.geo.lat, lng: l.geo.lng }) : null,
			}))

		if (here) list = list.sort((a, b) => (a.distance ?? 1e9) - (b.distance ?? 1e9))
		if (saved) {
			const i = list.findIndex((r) => r.store.slug === saved.slug)
			if (i > 0) list.unshift(...list.splice(i, 1))
		}
		return list
	}, [locations, q, region, openNow, here, saved])

	const shown = limit && !q && !region && !openNow ? results.slice(0, limit) : results

	function locate() {
		if (!navigator.geolocation) return setGeoError('Location is not available in this browser.')
		setLocating(true)
		setGeoError(null)
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setHere({ lat: pos.coords.latitude, lng: pos.coords.longitude })
				setLocating(false)
			},
			() => {
				setGeoError('We couldn’t get your location. Try searching by city or ZIP.')
				setLocating(false)
			},
			{ enableHighAccuracy: false, timeout: 8000, maximumAge: 300_000 },
		)
	}

	return (
		<div className="space-y-6">
			<div className="card flex flex-col gap-3 p-3 md:flex-row md:items-center">
				<label className="flex flex-1 items-center gap-3 rounded-full bg-cream px-5 py-3 focus-within:ring-4 focus-within:ring-gold/50">
					<PiMagnifyingGlassBold className="shrink-0 text-brand" aria-hidden />
					<span className="sr-only">Search by city, ZIP, street or store number</span>
					<input
						type="search"
						value={q}
						onChange={(e) => setQ(e.target.value || null)}
						placeholder="Search city, ZIP, street or store #"
						className="w-full bg-transparent text-lg outline-none placeholder:text-ink/45"
						enterKeyHint="search"
					/>
				</label>
				<div className="flex flex-wrap gap-2">
					{hasGeo && (
						<button type="button" onClick={locate} className="action-navy px-5 py-3" disabled={locating}>
							{locating ? <PiSpinnerGapBold className="animate-spin" /> : <PiCrosshairBold />}
							Near me
						</button>
					)}
					{hasHours && (
						<button
							type="button"
							aria-pressed={openNow}
							onClick={() => setOpenNow((v) => !v)}
							className={cn(openNow ? 'action' : 'ghost', 'px-5 py-3 text-ink')}
						>
							Open now
						</button>
					)}
				</div>
			</div>

			{regions.length > 1 && (
				<div className="flex flex-wrap gap-2" role="group" aria-label="Filter by area">
					{[null, ...regions].map((r) => (
						<button
							key={r ?? 'all'}
							type="button"
							aria-pressed={region === r}
							onClick={() => setRegion(r)}
							className={cn(
								'rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors',
								region === r ? 'border-brand bg-brand text-white' : 'border-current/20 hover:border-current',
							)}
						>
							{r ?? 'All areas'}
						</button>
					))}
				</div>
			)}

			{geoError && <p className="text-sm font-semibold text-flame">{geoError}</p>}

			<p className="text-sm font-semibold opacity-70" aria-live="polite">
				{results.length === locations.length && !here
					? `${locations.length} Captain Jay's locations`
					: `${results.length} ${results.length === 1 ? 'store' : 'stores'} found${here ? ', nearest first' : ''}`}
			</p>

			{shown.length ? (
				<ul className="grid gap-4 text-ink sm:grid-cols-2 lg:grid-cols-3">
					{shown.map(({ store, distance }, i) => (
						<li key={store._id} data-reveal style={{ '--i': i % 6 } as React.CSSProperties}>
							<StoreCard
								store={store}
								mode={mode}
								distance={distance}
								saved={saved?.slug === store.slug}
								badge={<OpenBadge hours={store.hours} />}
								onOrder={() =>
									saveStore({
										slug: store.slug,
										name: store.name,
										orderUrl: orderHref(store),
										storeNumber: store.storeNumber,
									})
								}
							/>
						</li>
					))}
				</ul>
			) : (
				<div className="card p-8 text-center text-ink">
					<p className="h4">No stores match “{q}”</p>
					<p className="mt-2 text-ink/70">Try a nearby city, a main road like “7 Mile”, or clear the filters.</p>
					<button
						type="button"
						className="action mt-4"
						onClick={() => {
							setQ(null)
							setRegion(null)
							setOpenNow(false)
						}}
					>
						Show all stores
					</button>
				</div>
			)}

			{limit && shown.length < results.length && (
				<div className="text-center">
					<Link href="/locations" className="action-outline">
						See all {locations.length} locations
					</Link>
				</div>
			)}
		</div>
	)
}
