'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import {
	useCallback,
	useDeferredValue,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react'
import {
	PiCrosshairBold,
	PiListBold,
	PiMagnifyingGlassBold,
	PiMapTrifoldBold,
	PiNavigationArrowBold,
	PiPhoneBold,
	PiStorefrontBold,
	PiXBold,
} from 'react-icons/pi'
import {
	addressLine,
	directionsUrl,
	distanceMiles,
	isFreshMarket,
	openStatus,
	type LocationSummary,
} from '@/lib/locations'
import { cn } from '@/lib/utils'
import css from './explorer.module.css'

const LocatorMap = dynamic(() => import('./locator-map'), {
	ssr: false,
	loading: () => <div className="size-full animate-pulse bg-[#e8edf0]" />,
})

type Mode = 'pickup' | 'delivery'
type Feature = 'fresh' | 'ebt'

const SYNONYMS: Record<string, string> = {
	road: 'rd',
	street: 'st',
	saint: 'st',
	avenue: 'ave',
	freeway: 'fwy',
	township: 'twp',
	mi: 'mile',
	west: 'w',
	east: 'e',
}

const STOP = new Set([
	'store',
	'no',
	'number',
	'num',
	'and',
	'at',
	'near',
	'the',
	'in',
	'mi',
	'michigan',
])

/** lowercase, strip punctuation and brand words, map common spellings */
function tokenize(s: string) {
	return s
		.toLowerCase()
		.replace(/captain\s*jay['’]?s?/g, ' ')
		.replace(/[#.,’'&()/-]/g, ' ')
		.split(/\s+/)
		.filter((t) => t && !STOP.has(t))
		.map((t) => SYNONYMS[t] ?? t)
}

const haystack = (l: LocationSummary) =>
	tokenize(
		[
			l.title,
			l.crossStreets,
			l.address,
			l.city,
			l.zip,
			l.storeNumber,
			l.region,
			l.phone?.replace(/\D/g, ''),
		]
			.filter(Boolean)
			.join(' '),
	).join(' ')

function Highlight({ text, terms }: { text: string; terms: string[] }) {
	if (!terms.length) return <>{text}</>
	const re = new RegExp(
		`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
		'gi',
	)
	return (
		<>
			{text.split(re).map((part, i) =>
				i % 2 ? (
					<mark key={i} className={css.mark}>
						{part}
					</mark>
				) : (
					part
				),
			)}
		</>
	)
}

const telHref = (phone: string) =>
	`tel:+1${phone.replace(/\D/g, '').slice(-10)}`

export default function Explorer({
	locations,
	fallbackOrderUrl,
	fallbackPhone,
	initialFeature,
}: {
	locations: LocationSummary[]
	fallbackOrderUrl: string
	fallbackPhone: string
	initialFeature?: Feature | null
}) {
	const [mode, setMode] = useState<Mode>('pickup')
	const [query, setQuery] = useState('')
	const q = useDeferredValue(query)
	const [city, setCity] = useState<string | null>(null)
	const [feature] = useState<Feature | null>(initialFeature ?? null)
	const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(
		null,
	)
	const [geoState, setGeoState] = useState<'idle' | 'loading' | 'denied'>(
		'idle',
	)
	const [now, setNow] = useState<Date | null>(null)
	const [active, setActive] = useState<string | null>(null)
	const [showMap, setShowMap] = useState(false)
	const input = useRef<HTMLInputElement>(null)
	const list = useRef<HTMLDivElement>(null)
	const ready = useRef(false)

	// shareable ?q= / ?city=, live clock for open status
	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		if (params.get('q')) setQuery(params.get('q')!)
		if (params.get('city')) setCity(params.get('city'))
		if (params.get('mode') === 'delivery') setMode('delivery')
		ready.current = true
		setNow(new Date())
		const id = setInterval(() => setNow(new Date()), 60_000)
		return () => clearInterval(id)
	}, [])

	useEffect(() => {
		if (!ready.current) return
		const params = new URLSearchParams(window.location.search)
		query ? params.set('q', query) : params.delete('q')
		city ? params.set('city', city) : params.delete('city')
		mode === 'delivery' ? params.set('mode', 'delivery') : params.delete('mode')
		const qs = params.toString()
		window.history.replaceState(
			null,
			'',
			`${window.location.pathname}${qs ? `?${qs}` : ''}`,
		)
	}, [query, city, mode])

	// "/" jumps to search
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key !== '/') return
			if (
				(e.target as HTMLElement).closest(
					'input, textarea, select, [contenteditable]',
				)
			)
				return
			e.preventDefault()
			input.current?.focus()
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [])

	const indexed = useMemo(
		() => locations.map((l) => ({ l, hay: haystack(l) })),
		[locations],
	)

	const cities = useMemo(() => {
		const counts = new Map<string, number>()
		for (const l of locations)
			if (l.city) counts.set(l.city, (counts.get(l.city) ?? 0) + 1)
		return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
	}, [locations])

	const terms = useMemo(() => tokenize(q), [q])
	const highlightTerms = useMemo(
		() =>
			q
				.replace(/captain\s*jay['’]?s?/gi, ' ')
				.split(/[\s#,&]+/)
				.filter((t) => t && !STOP.has(t.toLowerCase())),
		[q],
	)

	const cityRank = useMemo(
		() => new Map(cities.map(([c], i) => [c, i])),
		[cities],
	)

	const results = useMemo(
		() =>
			indexed
				.filter(({ l, hay }) => {
					if (city && l.city !== city) return false
					if (feature === 'fresh' && !isFreshMarket(l)) return false
					if (feature === 'ebt' && !l.ebt) return false
					return terms.every((t) => hay.includes(t))
				})
				.map(({ l }) => ({
					l,
					exact: terms.includes(l.storeNumber ?? '-'),
					distance:
						origin && l.geo?.lat && l.geo?.lng
							? distanceMiles(origin, { lat: l.geo.lat, lng: l.geo.lng })
							: null,
				}))
				.sort(
					(a, b) =>
						Number(b.exact) - Number(a.exact) ||
						(a.distance ?? 0) - (b.distance ?? 0) ||
						(cityRank.get(a.l.city ?? '') ?? 99) -
							(cityRank.get(b.l.city ?? '') ?? 99) ||
						Number(a.l.storeNumber ?? 999) - Number(b.l.storeNumber ?? 999),
				),
		[indexed, terms, city, feature, origin, cityRank],
	)

	const shownLocations = useMemo(() => results.map((r) => r.l), [results])

	// picking a pin scrolls its card into view
	const selectFromMap = useCallback((id: string) => {
		setActive(id)
		document
			.getElementById(`store-${id}`)
			?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
	}, [])

	function locate() {
		if (!navigator.geolocation) return setGeoState('denied')
		setGeoState('loading')
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude })
				setQuery('')
				setCity(null)
				setGeoState('idle')
				list.current?.scrollTo({ top: 0 })
			},
			() => setGeoState('denied'),
			{ timeout: 10_000, maximumAge: 300_000 },
		)
	}

	function reset() {
		setQuery('')
		setCity(null)
		setOrigin(null)
		setActive(null)
	}

	const orderLabel = mode === 'pickup' ? 'Order pickup' : 'Order delivery'

	return (
		<div className={css.root}>
			{/* ---------- left: search + list ---------- */}
			<aside className={css.panel} aria-label="Find a store">
				<div className={css.top}>
					<h1 className={css.title}>Find a Captain Jay’s</h1>

					<div
						className={css.tabs}
						data-mode={mode}
						role="group"
						aria-label="Order type"
					>
						<button
							type="button"
							className={css.tab}
							aria-pressed={mode === 'pickup'}
							onClick={() => setMode('pickup')}
						>
							Pickup
						</button>
						<button
							type="button"
							className={css.tab}
							aria-pressed={mode === 'delivery'}
							onClick={() => setMode('delivery')}
						>
							Delivery
						</button>
					</div>

					<form
						role="search"
						onSubmit={(e) => {
							e.preventDefault()
							input.current?.blur()
							if (results[0]) setActive(results[0].l._id)
						}}
					>
						<label className={css.search}>
							<PiMagnifyingGlassBold
								className="size-5 shrink-0 text-[#0076b6]"
								aria-hidden
							/>
							<span className="sr-only">
								Search by city, ZIP, street, store name or store number
							</span>
							<input
								ref={input}
								type="search"
								value={query}
								onChange={(e) => {
									setQuery(e.target.value)
									setActive(null)
								}}
								onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
								placeholder="City, ZIP, street or store #"
								autoComplete="off"
								enterKeyHint="search"
							/>
							{query && (
								<button
									type="button"
									onClick={() => {
										setQuery('')
										input.current?.focus()
									}}
									className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-black/5"
									aria-label="Clear search"
								>
									<PiXBold aria-hidden />
								</button>
							)}
							<button
								type="button"
								onClick={locate}
								className={css.locate}
								aria-busy={geoState === 'loading'}
							>
								<PiCrosshairBold aria-hidden />
								{geoState === 'loading' ? 'Finding…' : 'Near me'}
							</button>
						</label>
					</form>
					{geoState === 'denied' && (
						<p className="relative mt-2 text-sm text-white/90" role="status">
							Location is off. Type your city or ZIP instead.
						</p>
					)}
				</div>

				<div className={css.chips} role="group" aria-label="Filter by city">
					<button
						type="button"
						className={css.chip}
						aria-pressed={!city}
						onClick={() => setCity(null)}
					>
						All cities
					</button>
					{cities.map(([c, n]) => (
						<button
							key={c}
							type="button"
							className={css.chip}
							aria-pressed={city === c}
							onClick={() => {
								setCity(city === c ? null : c)
								setActive(null)
								list.current?.scrollTo({ top: 0 })
							}}
						>
							{c} ({n})
						</button>
					))}
				</div>

				<div className={css.meta}>
					<p role="status" aria-live="polite">
						<strong className="text-[#0c1116]">
							<span key={results.length} className={css.countBump}>
								{results.length}
							</span>{' '}
							{results.length === 1 ? 'store' : 'stores'}
						</strong>
						{origin
							? ' nearest you'
							: city
								? ` in ${city}`
								: q
									? ` for “${q}”`
									: ' in Michigan'}
					</p>
					{(query || city || origin) && (
						<button
							type="button"
							onClick={reset}
							className="font-bold text-[#0076b6] hover:underline"
						>
							Reset
						</button>
					)}
				</div>

				<div ref={list} className={css.list}>
					{results.length === 0 ? (
						<div className="p-8 text-center">
							<p className="font-display text-3xl uppercase">No stores found</p>
							<p className="mt-2 text-sm text-[#0c1116]/65">
								Try a city, a street like “7 Mile”, or a store number like
								“118”.
							</p>
							<button
								type="button"
								onClick={reset}
								className={cn(css.order, 'mx-auto max-w-60')}
							>
								Show all stores
							</button>
						</div>
					) : (
						<ul>
							{results.map((r, i) => (
								<StoreCard
									key={r.l._id}
									{...r}
									index={i}
									terms={highlightTerms}
									now={now}
									active={active === r.l._id}
									onSelect={() => setActive(r.l._id)}
									orderLabel={orderLabel}
									fallbackOrderUrl={fallbackOrderUrl}
									fallbackPhone={fallbackPhone}
								/>
							))}
						</ul>
					)}
				</div>
			</aside>

			{/* ---------- right: map ---------- */}
			<div className={css.map} data-show={showMap}>
				<LocatorMap
					locations={shownLocations}
					active={active}
					origin={origin}
					onSelect={selectFromMap}
					orderLabel={orderLabel}
					fallbackOrderUrl={fallbackOrderUrl}
				/>
			</div>

			<button
				type="button"
				className={css.toggle}
				onClick={() => setShowMap((v) => !v)}
			>
				{showMap ? (
					<PiListBold aria-hidden />
				) : (
					<PiMapTrifoldBold aria-hidden />
				)}
				{showMap ? 'List view' : 'Map view'}
			</button>
		</div>
	)
}

function StoreCard({
	l,
	exact,
	distance,
	index,
	terms,
	now,
	active,
	onSelect,
	orderLabel,
	fallbackOrderUrl,
	fallbackPhone,
}: {
	l: LocationSummary
	exact: boolean
	distance: number | null
	index: number
	terms: string[]
	now: Date | null
	active: boolean
	onSelect: () => void
	orderLabel: string
	fallbackOrderUrl: string
	fallbackPhone: string
}) {
	const status = now ? openStatus(l.hours, now) : null
	const phone = l.phone || fallbackPhone
	const canOrder = l.acceptingOnlineOrders !== false

	return (
		<li
			id={`store-${l._id}`}
			className={css.card}
			data-active={active || exact}
			style={{ '--i': index } as React.CSSProperties}
			onClick={(e) => {
				if (!(e.target as HTMLElement).closest('a, button')) onSelect()
			}}
		>
			<div className="flex items-start justify-between gap-3">
				<h2 className={css.name}>
					<button
						type="button"
						onClick={onSelect}
						className="text-left uppercase hover:text-[#0076b6]"
					>
						<Highlight text={l.title} terms={terms} />
					</button>
				</h2>
				{distance !== null ? (
					<span className="shrink-0 text-sm font-extrabold text-[#0076b6]">
						{distance.toFixed(1)} mi
					</span>
				) : (
					l.storeNumber && (
						<span className={css.num}>
							#<Highlight text={l.storeNumber} terms={terms} />
						</span>
					)
				)}
			</div>

			<p className="mt-1 text-sm text-[#0c1116]/70">
				<Highlight text={addressLine(l)} terms={terms} />
			</p>

			<p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
				{status ? (
					<span
						className={cn(
							'font-bold',
							status.open ? 'text-[#15803d]' : 'text-[#0c1116]/55',
						)}
					>
						{status.label}
					</span>
				) : (
					<span className="text-[#0c1116]/55">Call for hours</span>
				)}
				<a
					href={telHref(phone)}
					className="inline-flex items-center gap-1 font-semibold hover:text-[#0076b6]"
				>
					<PiPhoneBold className="text-[#0076b6]" aria-hidden />
					{phone}
				</a>
			</p>

			{canOrder ? (
				<a href={l.orderUrl || fallbackOrderUrl} className={css.order}>
					{orderLabel}
				</a>
			) : (
				<p className="mt-3 text-xs font-bold text-[#0c1116]/55 uppercase">
					Online ordering paused at this store
				</p>
			)}

			<div className={css.links}>
				<Link href={`/locations/${l.slug}`}>
					<PiStorefrontBold aria-hidden /> Store info
				</Link>
				<a href={directionsUrl(l)} target="_blank" rel="noopener noreferrer">
					<PiNavigationArrowBold aria-hidden /> Directions
				</a>
			</div>
		</li>
	)
}
