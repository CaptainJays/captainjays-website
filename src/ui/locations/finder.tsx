'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { PiCrosshairBold, PiMagnifyingGlassBold } from 'react-icons/pi'
import {
	distanceMiles,
	isFreshMarket,
	openStatus,
	type LocationSummary,
} from '@/lib/locations'
import { cn } from '@/lib/utils'
import LocationCard from './location-card'

const LocationsMap = dynamic(() => import('./map'), {
	ssr: false,
	loading: () => <div className="bg-mist size-full animate-pulse" />,
})

const FILTERS = [
	{ value: 'all', label: 'All' },
	{ value: 'fried', label: 'Fried' },
	{ value: 'fresh', label: 'Fresh Market' },
	{ value: 'ebt', label: 'EBT' },
	{ value: 'open', label: 'Open now' },
] as const

type Filter = (typeof FILTERS)[number]['value']

export default function Finder({
	locations,
	fallbackOrderUrl,
	variant = 'compact',
	initialFilter = 'all',
}: {
	locations: LocationSummary[]
	fallbackOrderUrl: string
	variant?: 'compact' | 'full'
	initialFilter?: Filter
}) {
	const [query, setQuery] = useState('')
	const [filter, setFilter] = useState<Filter>(initialFilter)
	const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null)
	const [geoState, setGeoState] = useState<'idle' | 'loading' | 'denied'>('idle')
	const [now, setNow] = useState<Date | null>(null)
	const [active, setActive] = useState<string | null>(null)

	useEffect(() => {
		setNow(new Date())
		const id = setInterval(() => setNow(new Date()), 60_000)
		return () => clearInterval(id)
	}, [])

	const results = useMemo(() => {
		const q = query.trim().toLowerCase()
		return locations
			.map((l) => ({
				l,
				status: now ? openStatus(l.hours, now) : null,
				distance:
					origin && l.geo?.lat && l.geo?.lng
						? distanceMiles(origin, { lat: l.geo.lat, lng: l.geo.lng })
						: null,
			}))
			.filter(({ l, status }) => {
				if (filter === 'fried' && isFreshMarket(l)) return false
				if (filter === 'fresh' && !isFreshMarket(l)) return false
				if (filter === 'ebt' && !l.ebt) return false
				if (filter === 'open' && !status?.open) return false
				if (!q) return true
				return [l.title, l.city, l.zip, l.address]
					.filter(Boolean)
					.some((v) => v!.toLowerCase().includes(q))
			})
			.sort((a, b) =>
				a.distance !== null && b.distance !== null
					? a.distance - b.distance
					: (a.l.city ?? '').localeCompare(b.l.city ?? '') ||
						a.l.title.localeCompare(b.l.title),
			)
	}, [locations, query, filter, origin, now])

	const shown = variant === 'compact' ? results.slice(0, 3) : results

	function locate() {
		if (!navigator.geolocation) return setGeoState('denied')
		setGeoState('loading')
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude })
				setQuery('')
				setGeoState('idle')
			},
			() => setGeoState('denied'),
			{ timeout: 10_000, maximumAge: 300_000 },
		)
	}

	const controls = (
		<div className="space-y-3">
			<div className="flex flex-col gap-2 sm:flex-row">
				<label className="input flex grow items-center gap-2">
					<PiMagnifyingGlassBold className="text-navy/50 shrink-0" aria-hidden />
					<span className="sr-only">Search by city, ZIP or street</span>
					<input
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="City, ZIP or street"
						className="w-full bg-transparent outline-none"
						autoComplete="postal-code"
					/>
				</label>
				<button
					type="button"
					onClick={locate}
					className="action-navy shrink-0"
					aria-busy={geoState === 'loading'}
				>
					<PiCrosshairBold aria-hidden />
					{geoState === 'loading' ? 'Locating…' : 'Use my location'}
				</button>
			</div>
			{geoState === 'denied' && (
				<p className="text-sm" role="status">
					We couldn’t get your location. Type your city or ZIP instead.
				</p>
			)}
			{variant === 'full' && (
				<div className="flex flex-wrap gap-2" role="group" aria-label="Filter stores">
					{FILTERS.map((f) => (
						<button
							key={f.value}
							type="button"
							aria-pressed={filter === f.value}
							onClick={() => setFilter(f.value)}
							className={cn(
								'rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition-colors',
								filter === f.value
									? 'border-navy bg-navy text-white'
									: 'border-navy/15 text-navy hover:border-navy/40 bg-white',
							)}
						>
							{f.label}
						</button>
					))}
				</div>
			)}
		</div>
	)

	const list = (
		<>
			<p className="sr-only" role="status" aria-live="polite">
				{results.length} {results.length === 1 ? 'store' : 'stores'} found
			</p>
			{shown.length ? (
				<ul
					className={cn(
						'grid gap-3',
						variant === 'compact' && 'md:grid-cols-3',
					)}
				>
					{shown.map(({ l, status, distance }) => (
						<li key={l._id} onMouseEnter={() => setActive(l._id)}>
							<LocationCard
								location={l}
								status={status}
								distance={distance}
								fallbackOrderUrl={fallbackOrderUrl}
								active={active === l._id}
								headingLevel={variant === 'full' ? 'h2' : 'h3'}
								className="h-full"
							/>
						</li>
					))}
				</ul>
			) : (
				<div className="rounded-2xl bg-white p-6 text-navy">
					<p className="h4">No stores match that.</p>
					<p className="mt-1 text-sm">
						Try a nearby city, clear the filter, or{' '}
						<button
							type="button"
							className="link"
							onClick={() => {
								setQuery('')
								setFilter('all')
							}}
						>
							show all stores
						</button>
						.
					</p>
				</div>
			)}
		</>
	)

	if (variant === 'compact') {
		return (
			<div className="space-y-6">
				{controls}
				{list}
				<Link href="/locations" className="action-outline">
					See all {locations.length} locations
				</Link>
			</div>
		)
	}

	return (
		<div className="grid lg:grid-cols-[minmax(0,30rem)_1fr]">
			<div className="space-y-4 px-4 py-6 md:px-8 lg:max-h-[calc(100svh-var(--header-height))] lg:overflow-y-auto">
				{controls}
				{list}
			</div>
			<div className="relative h-[60svh] lg:sticky lg:top-(--header-height) lg:h-[calc(100svh-var(--header-height))]">
				<LocationsMap
					locations={results.map((r) => r.l)}
					active={active}
					origin={origin}
					onSelect={setActive}
				/>
			</div>
		</div>
	)
}
