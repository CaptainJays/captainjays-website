'use client'

import Link from 'next/link'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import {
	PiArrowUpRightBold,
	PiCrosshairBold,
	PiMagnifyingGlassBold,
	PiNavigationArrowBold,
	PiPhoneBold,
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

type Feature = 'fresh' | 'ebt'

const EXAMPLES = [
	'Southfield',
	'118',
	'Gratiot',
	'8 Mile',
	'Warren',
	'Grand Rapids',
]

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
	const [query, setQuery] = useState('')
	const q = useDeferredValue(query)
	const [city, setCity] = useState<string | null>(null)
	const [feature, setFeature] = useState<Feature | null>(initialFeature ?? null)
	const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(
		null,
	)
	const [geoState, setGeoState] = useState<'idle' | 'loading' | 'denied'>(
		'idle',
	)
	const [now, setNow] = useState<Date | null>(null)
	const [example, setExample] = useState(0)
	const input = useRef<HTMLInputElement>(null)
	const listTop = useRef<HTMLDivElement>(null)
	const ready = useRef(false)

	const hasGeo = locations.some((l) => l.geo?.lat && l.geo?.lng)

	// shareable ?q= and ?city=
	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		if (params.get('q')) setQuery(params.get('q')!)
		if (params.get('city')) setCity(params.get('city'))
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
		const qs = params.toString()
		window.history.replaceState(
			null,
			'',
			`${window.location.pathname}${qs ? `?${qs}` : ''}`,
		)
	}, [query, city])

	useEffect(() => {
		if (query) return
		const id = setInterval(
			() => setExample((i) => (i + 1) % EXAMPLES.length),
			2200,
		)
		return () => clearInterval(id)
	}, [query])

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
						Number(a.l.storeNumber ?? 999) - Number(b.l.storeNumber ?? 999),
				),
		[indexed, terms, city, feature, origin],
	)

	// group by city (biggest first) unless sorting by distance or showing an exact store #
	const groups = useMemo(() => {
		if (origin || results.some((r) => r.exact))
			return [[null, results] as const]
		const map = new Map<string, typeof results>()
		for (const r of results)
			map.set(r.l.city ?? 'Other', [...(map.get(r.l.city ?? 'Other') ?? []), r])
		return [...map].sort(
			(a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]),
		)
	}, [results, origin])

	function pickCity(c: string | null) {
		setCity((prev) => (prev === c ? null : c))
		listTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	function locate() {
		if (!navigator.geolocation) return setGeoState('denied')
		setGeoState('loading')
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude })
				setGeoState('idle')
				listTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
			},
			() => setGeoState('denied'),
			{ timeout: 10_000, maximumAge: 300_000 },
		)
	}

	function reset() {
		setQuery('')
		setCity(null)
		setFeature(null)
		setOrigin(null)
	}

	const filtered = !!(query || city || feature || origin)
	let index = 0

	return (
		<div className={css.root}>
			{/* ---------- photo hero ---------- */}
			<header className={css.hero}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/images/locations/interior.webp"
					alt=""
					className={css.heroBg}
					fetchPriority="high"
				/>
				<div className="mx-auto grid w-full max-w-7xl gap-10 px-4 pt-12 pb-14 md:px-8 md:pt-16 md:pb-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
					<div>
						<p
							className={cn(
								css.rise,
								'text-xs font-extrabold tracking-[0.2em] text-[#b0b7bc] uppercase',
							)}
						>
							{locations.length} stores · {cities.length} cities
						</p>
						<h1
							className={cn(css.rise, css.title, 'mt-3')}
							style={{ '--d': '100ms' } as React.CSSProperties}
						>
							Find your <em>Captain Jay’s</em>
						</h1>

						<form
							role="search"
							className={cn(css.rise, 'mt-8 max-w-xl')}
							style={{ '--d': '250ms' } as React.CSSProperties}
							onSubmit={(e) => {
								e.preventDefault()
								input.current?.blur()
								listTop.current?.scrollIntoView({
									behavior: 'smooth',
									block: 'start',
								})
							}}
						>
							<label className={css.search}>
								<PiMagnifyingGlassBold
									className="size-5 shrink-0 text-[#0076b6]"
									aria-hidden
								/>
								<span className="sr-only">
									Search by store name, street, city, ZIP or store number
								</span>
								<input
									ref={input}
									type="search"
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
									placeholder={`Search “${EXAMPLES[example]}”`}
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
										className="grid size-10 shrink-0 place-items-center rounded-full bg-black/5 hover:bg-black/10"
										aria-label="Clear search"
									>
										<PiXBold aria-hidden />
									</button>
								)}
								{hasGeo && (
									<button
										type="button"
										onClick={locate}
										aria-busy={geoState === 'loading'}
										className={cn(
											css.order,
											'flex-none max-sm:w-11 max-sm:px-0',
										)}
									>
										<PiCrosshairBold aria-hidden />
										<span className="max-sm:sr-only">
											{geoState === 'loading' ? 'Finding…' : 'Near me'}
										</span>
									</button>
								)}
							</label>
							{geoState === 'denied' && (
								<p className="mt-3 text-sm text-white/80" role="status">
									We couldn’t get your location. Type your city or ZIP instead.
								</p>
							)}
						</form>

						<div
							className={cn(css.rise, 'mt-5 flex flex-wrap gap-2')}
							style={{ '--d': '400ms' } as React.CSSProperties}
						>
							{cities.slice(0, 5).map(([c]) => (
								<button
									key={c}
									type="button"
									className={css.quick}
									onClick={() => pickCity(c)}
								>
									{c}
								</button>
							))}
						</div>
					</div>

					<div className="relative max-lg:hidden" aria-hidden>
						<div className={css.photoStack}>
							<div
								className={css.photo}
								style={
									{
										'--d': '300ms',
										top: '0',
										right: '4%',
										width: '62%',
										aspectRatio: '513/366',
										rotate: '3deg',
									} as React.CSSProperties
								}
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src="/images/locations/storefront.webp" alt="" />
								<span className={css.photoTag}>Open late</span>
							</div>
							<div
								className={css.photo}
								style={
									{
										'--d': '500ms',
										bottom: '0',
										left: '2%',
										width: '58%',
										aspectRatio: '5/4',
										rotate: '-4deg',
									} as React.CSSProperties
								}
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src="/images/locations/food-box.webp" alt="" />
								<span className={css.photoTag}>You buy, we fry</span>
							</div>
						</div>
					</div>
				</div>
			</header>

			{/* ---------- sticky city bar ---------- */}
			<div className={css.bar}>
				<div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 md:px-8">
					<div
						className={cn(css.chips, 'min-w-0 grow')}
						role="group"
						aria-label="Filter by city"
					>
						<button
							type="button"
							className={css.chip}
							aria-pressed={!city}
							onClick={() => setCity(null)}
						>
							All <small>{locations.length}</small>
						</button>
						{cities.map(([c, n]) => (
							<button
								key={c}
								type="button"
								className={css.chip}
								aria-pressed={city === c}
								onClick={() => pickCity(c)}
							>
								{c} <small>{n}</small>
							</button>
						))}
					</div>
				</div>
			</div>

			{/* ---------- store list ---------- */}
			<div
				ref={listTop}
				className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-12"
				style={{ scrollMarginTop: 'calc(var(--header-height, 0px) + 3.5rem)' }}
			>
				<div className="mb-6 flex items-baseline justify-between gap-3">
					<p role="status" aria-live="polite" className="text-[#0c1116]/70">
						<strong className="font-display text-3xl text-[#0c1116]">
							<span key={results.length} className={css.countBump}>
								{results.length}
							</span>
						</strong>{' '}
						{results.length === 1 ? 'store' : 'stores'}
						{city && <> in {city}</>}
						{q && <> for “{q}”</>}
					</p>
					{filtered && (
						<button
							type="button"
							onClick={reset}
							className="text-sm font-bold text-[#0076b6] hover:underline"
						>
							Show all
						</button>
					)}
				</div>

				{results.length === 0 ? (
					<div className="rounded-2xl bg-white p-10 text-center">
						<p className="font-display text-4xl uppercase">No match</p>
						<p className="mt-2 text-[#0c1116]/65">
							Try a city, a street like “7 Mile”, or a store number like “118”.
						</p>
						<button
							type="button"
							onClick={reset}
							className={cn(css.order, 'mt-6 inline-flex flex-none')}
						>
							Show all {locations.length} stores
						</button>
					</div>
				) : (
					<div className="space-y-8">
						{groups.map(([c, rows]) => (
							<section
								key={c ?? 'all'}
								aria-label={c ?? 'Stores'}
								className="space-y-3"
							>
								{c && (
									<h2 className={css.cityLabel}>
										{c} · {rows.length}
									</h2>
								)}
								<ul className="grid gap-3 lg:grid-cols-2">
									{rows.map((r) => (
										<Row
											key={r.l._id}
											{...r}
											index={index++}
											terms={highlightTerms}
											now={now}
											fallbackOrderUrl={fallbackOrderUrl}
											fallbackPhone={fallbackPhone}
										/>
									))}
								</ul>
							</section>
						))}
					</div>
				)}
			</div>

			{/* ---------- photo band ---------- */}
			<section className={css.band}>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src="/images/locations/band.webp" alt="" loading="lazy" />
				<div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
					<h2 className="font-display max-w-xl text-5xl leading-[0.9] uppercase md:text-7xl">
						Hot, fresh &amp; ready when you are
					</h2>
					<p className="mt-4 max-w-md text-lg text-white/85">
						Not sure which store is closest? Call{' '}
						<a
							href={telHref(fallbackPhone)}
							className="font-bold underline underline-offset-4"
						>
							{fallbackPhone}
						</a>
						.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<a
							href={fallbackOrderUrl}
							className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-extrabold tracking-wider text-[#00507c] uppercase transition-transform hover:-translate-y-0.5"
						>
							Order online <PiArrowUpRightBold aria-hidden />
						</a>
						<Link
							href="/menu"
							className="inline-flex min-h-12 items-center rounded-full border border-white/70 px-7 text-sm font-extrabold tracking-wider uppercase transition-colors hover:bg-white/10"
						>
							See the menu
						</Link>
					</div>
				</div>
			</section>
		</div>
	)
}

function Row({
	l,
	exact,
	distance,
	index,
	terms,
	now,
	fallbackOrderUrl,
	fallbackPhone,
}: {
	l: LocationSummary
	exact: boolean
	distance: number | null
	index: number
	terms: string[]
	now: Date | null
	fallbackOrderUrl: string
	fallbackPhone: string
}) {
	const status = now ? openStatus(l.hours, now) : null
	const phone = l.phone || fallbackPhone
	const canOrder = l.acceptingOnlineOrders !== false

	return (
		<li
			className={css.row}
			data-exact={exact}
			style={{ '--i': index } as React.CSSProperties}
		>
			<span
				className={css.num}
				aria-label={l.storeNumber ? `Store ${l.storeNumber}` : undefined}
			>
				<span>
					<small>NO.</small>
					<Highlight text={l.storeNumber ?? '—'} terms={terms} />
				</span>
			</span>

			<div className="min-w-0">
				<h3 className="truncate text-lg leading-tight font-extrabold">
					<Link href={`/locations/${l.slug}`} className="hover:text-[#0076b6]">
						<Highlight text={l.title} terms={terms} />
					</Link>
				</h3>
				<p className="truncate text-sm text-[#0c1116]/60">
					<Highlight text={addressLine(l)} terms={terms} />
				</p>
				{(status || distance !== null || isFreshMarket(l)) && (
					<p className="mt-1 flex flex-wrap gap-x-3">
						{status && (
							<span
								className={css.open}
								style={{ color: status.open ? '#15803d' : '#6b7280' }}
							>
								<span
									className="size-1.5 rounded-full bg-current"
									aria-hidden
								/>
								{status.label}
							</span>
						)}
						{distance !== null && (
							<span className={css.open}>{distance.toFixed(1)} mi</span>
						)}
						{isFreshMarket(l) && (
							<span className={cn(css.open, 'text-[#0076b6]')}>
								Fresh Market
							</span>
						)}
					</p>
				)}
			</div>

			<div className={css.actions}>
				{canOrder ? (
					<a href={l.orderUrl || fallbackOrderUrl} className={css.order}>
						Order
					</a>
				) : (
					<span className="grow self-center text-xs font-bold text-[#0c1116]/50 uppercase">
						Ordering paused
					</span>
				)}
				<a
					href={directionsUrl(l)}
					target="_blank"
					rel="noopener noreferrer"
					className={css.icon}
					aria-label={`Directions to ${l.title}`}
					title="Directions"
				>
					<PiNavigationArrowBold aria-hidden />
				</a>
				<a
					href={telHref(phone)}
					className={css.icon}
					aria-label={`Call ${phone}`}
					title={`Call ${phone}`}
				>
					<PiPhoneBold aria-hidden />
				</a>
			</div>
		</li>
	)
}
