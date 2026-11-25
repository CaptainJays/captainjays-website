'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import {
	PiArrowRightBold,
	PiArrowUpRightBold,
	PiCaretDownBold,
	PiCrosshairBold,
	PiMagnifyingGlassBold,
	PiNavigationArrowBold,
	PiPhoneBold,
	PiXBold,
} from 'react-icons/pi'
import {
	addressLine,
	DAYS,
	detroitNow,
	directionsUrl,
	distanceMiles,
	formatTime,
	hoursFor,
	isFreshMarket,
	openStatus,
	type LocationSummary,
} from '@/lib/locations'
import { cn } from '@/lib/utils'
import css from './explorer.module.css'

const LocationsMap = dynamic(() => import('./map'), {
	ssr: false,
	loading: () => <div className="size-full animate-pulse bg-white/5" />,
})

type Feature = 'open' | 'fresh' | 'ebt'
type Sort = 'city' | 'number' | 'near'

const EXAMPLES = [
	'Southfield',
	'#118',
	'Gratiot',
	'8 Mile',
	'Warren',
	'Grand Rapids',
	'48221',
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
	north: 'n',
	south: 's',
}

/** lowercase, strip punctuation and brand words, map common spellings */
function tokenize(s: string) {
	return s
		.toLowerCase()
		.replace(/captain\s*jay['’]?s?/g, ' ')
		.replace(/[#.,’'&()/-]/g, ' ')
		.split(/\s+/)
		.filter(Boolean)
		.map((t) => SYNONYMS[t] ?? t)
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

function haystack(l: LocationSummary) {
	return tokenize(
		[
			l.title,
			l.crossStreets,
			l.address,
			l.city,
			l.state,
			l.zip,
			l.storeNumber,
			l.region,
			l.phone?.replace(/\D/g, ''),
			isFreshMarket(l) && 'fresh market',
			l.ebt && 'ebt',
		]
			.filter(Boolean)
			.join(' '),
	).join(' ')
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
	if (!terms.length) return <>{text}</>
	const re = new RegExp(
		`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
		'gi',
	)
	const parts = text.split(re)
	return (
		<>
			{parts.map((part, i) =>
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
	const deferredQuery = useDeferredValue(query)
	const [city, setCity] = useState<string | null>(null)
	const [feature, setFeature] = useState<Feature | null>(initialFeature ?? null)
	const [sort, setSort] = useState<Sort>('city')
	const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(
		null,
	)
	const [geoState, setGeoState] = useState<'idle' | 'loading' | 'denied'>(
		'idle',
	)
	const [now, setNow] = useState<Date | null>(null)
	const [active, setActive] = useState<string | null>(null)
	const [example, setExample] = useState(0)
	const [focused, setFocused] = useState(false)
	const input = useRef<HTMLInputElement>(null)
	const resultsTop = useRef<HTMLDivElement>(null)
	const hydrated = useRef(false)

	const hasGeo = locations.some((l) => l.geo?.lat && l.geo?.lng)
	const hasHours = locations.some((l) => l.hours?.length)
	const hasFresh = locations.some(isFreshMarket)
	const hasEbt = locations.some((l) => l.ebt)

	// read ?q= / ?city= once on mount, then keep the URL in sync (shareable searches)
	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		const q = params.get('q')
		const c = params.get('city')
		if (q) setQuery(q)
		if (c) setCity(c)
		hydrated.current = true
	}, [])

	useEffect(() => {
		if (!hydrated.current) return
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
		setNow(new Date())
		const id = setInterval(() => setNow(new Date()), 60_000)
		return () => clearInterval(id)
	}, [])

	useEffect(() => {
		if (query || focused) return
		const id = setInterval(
			() => setExample((i) => (i + 1) % EXAMPLES.length),
			2400,
		)
		return () => clearInterval(id)
	}, [query, focused])

	// "/" focuses search, Esc clears it
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			const target = e.target as HTMLElement
			const typing = target.closest(
				'input, textarea, select, [contenteditable]',
			)
			if (e.key === '/' && !typing) {
				e.preventDefault()
				input.current?.focus()
			}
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

	const rawTerms = useMemo(
		() =>
			deferredQuery
				.replace(/captain\s*jay['’]?s?/gi, ' ')
				.split(/[\s#,&]+/)
				.filter((t) => t.length > 0 && !STOP.has(t.toLowerCase())),
		[deferredQuery],
	)

	const results = useMemo(() => {
		const terms = tokenize(deferredQuery).filter((t) => !STOP.has(t))
		return indexed
			.filter(({ l, hay }) => {
				if (city && l.city !== city) return false
				if (feature === 'fresh' && !isFreshMarket(l)) return false
				if (feature === 'ebt' && !l.ebt) return false
				if (feature === 'open' && !(now && openStatus(l.hours, now)?.open))
					return false
				return terms.every((t) => hay.includes(t))
			})
			.map(({ l }) => ({
				l,
				status: now ? openStatus(l.hours, now) : null,
				distance:
					origin && l.geo?.lat && l.geo?.lng
						? distanceMiles(origin, { lat: l.geo.lat, lng: l.geo.lng })
						: null,
				exact: terms.length > 0 && terms.includes(l.storeNumber ?? '-'),
			}))
			.sort((a, b) => {
				if (a.exact !== b.exact) return a.exact ? -1 : 1
				if (sort === 'near' && a.distance !== null && b.distance !== null)
					return a.distance - b.distance
				if (sort === 'number')
					return Number(a.l.storeNumber ?? 999) - Number(b.l.storeNumber ?? 999)
				return (
					(a.l.city ?? '').localeCompare(b.l.city ?? '') ||
					Number(a.l.storeNumber ?? 999) - Number(b.l.storeNumber ?? 999) ||
					a.l.title.localeCompare(b.l.title)
				)
			})
	}, [indexed, deferredQuery, city, feature, sort, origin, now])

	const grouped = useMemo(() => {
		if (sort !== 'city' || results.some((r) => r.exact)) return null
		const groups = new Map<string, typeof results>()
		for (const r of results) {
			const key = r.l.city ?? 'Other'
			groups.set(key, [...(groups.get(key) ?? []), r])
		}
		// biggest cities first (Detroit), then A–Z
		return [...groups].sort(
			(a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]),
		)
	}, [results, sort])

	function locate() {
		if (!navigator.geolocation) return setGeoState('denied')
		setGeoState('loading')
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude })
				setSort('near')
				setGeoState('idle')
			},
			() => setGeoState('denied'),
			{ timeout: 10_000, maximumAge: 300_000 },
		)
	}

	function reset() {
		setQuery('')
		setCity(null)
		setFeature(null)
		input.current?.focus()
	}

	function pickCity(c: string | null) {
		setCity((prev) => (prev === c ? null : c))
		resultsTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	const filtered = !!(query || city || feature)
	let i = 0
	const card = (r: (typeof results)[number]) => (
		<li key={r.l._id} onMouseEnter={() => setActive(r.l._id)}>
			<StoreCard
				{...r}
				index={i++}
				terms={rawTerms}
				active={active === r.l._id}
				today={now ? detroitNow(now).day : null}
				fallbackOrderUrl={fallbackOrderUrl}
				fallbackPhone={fallbackPhone}
			/>
		</li>
	)

	return (
		<div className={css.root}>
			{/* ---------- hero + search ---------- */}
			<header className={css.hero}>
				<div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-10 md:px-8 md:pt-14 md:pb-12">
					<p className={css.eyebrow}>
						<span className={css.pulse} aria-hidden />
						{locations.length} stores · {cities.length} cities · Since 2003
					</p>

					<h1 className={cn(css.title, 'mt-6')}>
						<span
							className={css.word}
							style={{ '--i': 0 } as React.CSSProperties}
						>
							Find
						</span>{' '}
						<span
							className={cn(css.word, css.outline)}
							style={{ '--i': 1 } as React.CSSProperties}
						>
							your
						</span>{' '}
						<br className="sm:hidden" />
						<span
							className={cn(css.word, css.blue)}
							style={{ '--i': 2 } as React.CSSProperties}
						>
							Captain
						</span>{' '}
						<span
							className={cn(css.word, css.blue)}
							style={{ '--i': 3 } as React.CSSProperties}
						>
							Jay’s
						</span>
					</h1>

					<p
						className={cn(
							css.fadeUp,
							'mt-5 max-w-xl text-lg text-[#b0b7bc] md:text-xl',
						)}
						style={{ '--d': '450ms' } as React.CSSProperties}
					>
						Fresh fish and chicken across Metro Detroit and Grand Rapids. Search
						by store name, street, city, ZIP or store number.
					</p>

					<form
						role="search"
						className={cn(css.fadeUp, 'mt-8 max-w-3xl')}
						style={{ '--d': '600ms' } as React.CSSProperties}
						onSubmit={(e) => {
							e.preventDefault()
							input.current?.blur()
							resultsTop.current?.scrollIntoView({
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
								Search stores by name, street, city, ZIP or store number
							</span>
							<input
								ref={input}
								type="search"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								onFocus={() => setFocused(true)}
								onBlur={() => setFocused(false)}
								onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
								placeholder={`Try “${EXAMPLES[example]}”`}
								autoComplete="off"
								enterKeyHint="search"
							/>
							{query ? (
								<button
									type="button"
									onClick={() => {
										setQuery('')
										input.current?.focus()
									}}
									className="grid size-9 shrink-0 place-items-center rounded-full bg-black/5 hover:bg-black/10"
									aria-label="Clear search"
								>
									<PiXBold aria-hidden />
								</button>
							) : (
								<span className={cn(css.kbd, 'max-sm:hidden')} aria-hidden>
									/
								</span>
							)}
							{hasGeo && (
								<button
									type="button"
									onClick={locate}
									aria-busy={geoState === 'loading'}
									className={cn(
										css.btnPrimary,
										'shrink-0 max-sm:w-11 max-sm:px-0',
									)}
								>
									<PiCrosshairBold className="size-4" aria-hidden />
									<span className="max-sm:sr-only">
										{geoState === 'loading' ? 'Locating…' : 'Near me'}
									</span>
								</button>
							)}
						</label>
						{geoState === 'denied' && (
							<p className="mt-3 text-sm text-[#b0b7bc]" role="status">
								We couldn’t get your location. Type your city or ZIP instead.
							</p>
						)}
					</form>
				</div>
			</header>

			{/* ---------- sticky filters ---------- */}
			<div className={css.toolbar}>
				<div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 md:px-8">
					<div
						className={cn(css.chips, 'min-w-0 grow')}
						role="group"
						aria-label="Filter by city"
					>
						<button
							type="button"
							className={css.chip}
							aria-pressed={!city && !feature}
							onClick={() => {
								setCity(null)
								setFeature(null)
							}}
						>
							All <span className={css.chipCount}>{locations.length}</span>
						</button>
						{hasHours && (
							<FeatureChip
								value="open"
								label="Open now"
								feature={feature}
								setFeature={setFeature}
							/>
						)}
						{hasFresh && (
							<FeatureChip
								value="fresh"
								label="Fresh Market"
								feature={feature}
								setFeature={setFeature}
							/>
						)}
						{hasEbt && (
							<FeatureChip
								value="ebt"
								label="EBT"
								feature={feature}
								setFeature={setFeature}
							/>
						)}
						{cities.map(([c, n]) => (
							<button
								key={c}
								type="button"
								className={css.chip}
								aria-pressed={city === c}
								onClick={() => pickCity(c)}
							>
								{c} <span className={css.chipCount}>{n}</span>
							</button>
						))}
					</div>
					<label className="shrink-0 max-sm:hidden">
						<span className="sr-only">Sort stores</span>
						<select
							className={css.select}
							value={sort}
							onChange={(e) => setSort(e.target.value as Sort)}
						>
							<option value="city">By city</option>
							<option value="number">By store #</option>
							{origin && <option value="near">Nearest</option>}
						</select>
					</label>
				</div>
			</div>

			{/* ---------- results ---------- */}
			<div
				ref={resultsTop}
				className={cn(
					'mx-auto w-full max-w-7xl px-4 py-10 md:px-8 md:py-14',
					hasGeo &&
						'xl:grid xl:max-w-none xl:grid-cols-[minmax(0,1fr)_38vw] xl:gap-8 xl:py-0 xl:pr-0',
				)}
				style={{ scrollMarginTop: 'var(--header-height, 0px)' }}
			>
				<div className={cn('space-y-10', hasGeo && 'xl:py-14')}>
					<div className="flex flex-wrap items-baseline justify-between gap-3">
						<p className="text-[#b0b7bc]" role="status" aria-live="polite">
							<strong className={cn(css.count, 'text-2xl text-white')}>
								<span key={results.length} className={css.countBump}>
									{results.length}
								</span>
							</strong>{' '}
							{results.length === 1 ? 'store' : 'stores'}
							{city && <> in {city}</>}
							{deferredQuery && <> matching “{deferredQuery}”</>}
						</p>
						{filtered && (
							<button
								type="button"
								onClick={reset}
								className="text-sm font-bold text-[#1a9be0] underline-offset-4 hover:underline"
							>
								Clear all
							</button>
						)}
					</div>

					{results.length === 0 ? (
						<div className={cn(css.empty, 'p-8 text-center md:p-12')}>
							<p className="font-display text-4xl uppercase">
								No stores match that
							</p>
							<p className="mx-auto mt-2 max-w-md text-[#b0b7bc]">
								Try a nearby city, a cross street like “7 Mile”, or a store
								number like “118”.
							</p>
							<button
								type="button"
								onClick={reset}
								className={cn(css.btnPrimary, 'mt-6')}
							>
								Show all {locations.length} stores
							</button>
						</div>
					) : grouped ? (
						grouped.map(([c, rows]) => (
							<section
								key={c}
								aria-labelledby={`city-${c}`}
								className="space-y-5"
							>
								<div className={css.cityHeading} id={`city-${c}`}>
									<h2>{c}</h2>
									<span className="text-sm font-bold text-[#b0b7bc]">
										{rows.length} {rows.length === 1 ? 'store' : 'stores'}
									</span>
								</div>
								<ul
									className={cn(
										'grid gap-4 sm:grid-cols-2',
										hasGeo ? 'lg:grid-cols-2' : 'lg:grid-cols-3',
									)}
								>
									{rows.map(card)}
								</ul>
							</section>
						))
					) : (
						<ul
							className={cn(
								'grid gap-4 sm:grid-cols-2',
								hasGeo ? 'lg:grid-cols-2' : 'lg:grid-cols-3',
							)}
						>
							{results.map(card)}
						</ul>
					)}
				</div>

				{hasGeo && (
					<div className="relative mt-10 h-[60svh] overflow-hidden rounded-3xl xl:sticky xl:top-[calc(var(--header-height,0px)+3.6rem)] xl:mt-0 xl:h-[calc(100svh-var(--header-height,0px)-3.6rem)] xl:rounded-none">
						<LocationsMap
							locations={results.map((r) => r.l)}
							active={active}
							origin={origin}
							onSelect={setActive}
						/>
					</div>
				)}
			</div>

			{/* ---------- help band ---------- */}
			<section className={css.band}>
				<div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
					<div>
						<h2 className="font-display text-5xl leading-none uppercase md:text-6xl">
							Can’t find your store?
						</h2>
						<p className="mt-2 text-lg text-white/85">
							Call us at{' '}
							<a
								href={telHref(fallbackPhone)}
								className="font-bold underline underline-offset-4"
							>
								{fallbackPhone}
							</a>{' '}
							and we’ll point you to the closest kitchen.
						</p>
					</div>
					<div className="flex flex-wrap gap-3">
						<a
							href={fallbackOrderUrl}
							className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-extrabold tracking-wider text-black uppercase transition-transform hover:-translate-y-0.5"
						>
							Order online <PiArrowUpRightBold aria-hidden />
						</a>
						<Link
							href="/menu"
							className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-6 text-sm font-extrabold tracking-wider uppercase transition-colors hover:bg-white/10"
						>
							See the menu <PiArrowRightBold aria-hidden />
						</Link>
					</div>
				</div>
			</section>
		</div>
	)
}

function FeatureChip({
	value,
	label,
	feature,
	setFeature,
}: {
	value: Feature
	label: string
	feature: Feature | null
	setFeature: (f: Feature | null) => void
}) {
	return (
		<button
			type="button"
			className={css.chip}
			aria-pressed={feature === value}
			onClick={() => setFeature(feature === value ? null : value)}
		>
			{label}
		</button>
	)
}

function StoreCard({
	l,
	status,
	distance,
	exact,
	index,
	terms,
	active,
	today,
	fallbackOrderUrl,
	fallbackPhone,
}: {
	today: string | null
	l: LocationSummary
	status: { open: boolean; label: string } | null
	distance: number | null
	exact: boolean
	index: number
	terms: string[]
	active: boolean
	fallbackOrderUrl: string
	fallbackPhone: string
}) {
	const canOrder = l.acceptingOnlineOrders !== false
	const order = l.orderUrl || fallbackOrderUrl
	const phone = l.phone || fallbackPhone
	const todays = today ? hoursFor(l.hours, today) : null

	return (
		<article
			className={css.card}
			data-active={active || exact}
			style={{ '--i': index } as React.CSSProperties}
			onPointerMove={(e) => {
				const r = e.currentTarget.getBoundingClientRect()
				e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
				e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
			}}
		>
			<div className="flex grow flex-col gap-4 p-5 md:p-6">
				<div className="flex items-start justify-between gap-3">
					{l.storeNumber ? (
						<span
							className={css.storeNo}
							aria-label={`Store number ${l.storeNumber}`}
						>
							#<Highlight text={l.storeNumber} terms={terms} />
						</span>
					) : (
						<span />
					)}
					<div className="flex flex-col items-end gap-1.5">
						{status && (
							<span className={css.status} data-open={status.open}>
								<span
									className={cn(
										'size-1.5 rounded-full',
										status.open ? 'bg-[#6ee7a0]' : 'bg-[#b0b7bc]',
									)}
									aria-hidden
								/>
								{status.label}
							</span>
						)}
						{typeof distance === 'number' && (
							<span className="text-xs font-bold text-[#b0b7bc]">
								{distance.toFixed(1)} mi
							</span>
						)}
						{isFreshMarket(l) && (
							<span className="text-[0.6875rem] font-extrabold tracking-widest text-[#1a9be0] uppercase">
								Fresh Market
							</span>
						)}
					</div>
				</div>

				<div className="space-y-1">
					<p className="text-xs font-bold tracking-[0.14em] text-[#b0b7bc] uppercase">
						<Highlight text={l.city ?? ''} terms={terms} />
						{l.ebt && ' · EBT'}
					</p>
					<h3 className="font-display text-3xl leading-none uppercase">
						<Link
							href={`/locations/${l.slug}`}
							className="hover:text-[#1a9be0]"
						>
							<Highlight text={l.title} terms={terms} />
						</Link>
					</h3>
					<address className="text-sm text-white/70 not-italic">
						<Highlight text={addressLine(l)} terms={terms} />
					</address>
				</div>

				<div className="mt-auto space-y-2 text-sm">
					<a
						href={telHref(phone)}
						className="flex items-center gap-2 text-white/85 hover:text-[#1a9be0]"
					>
						<PiPhoneBold className="text-[#1a9be0]" aria-hidden />
						{phone}
						{!l.phone && (
							<span className="text-xs text-[#b0b7bc]">(main line)</span>
						)}
					</a>
					{l.hours?.length ? (
						<details className={css.details}>
							<summary className="flex items-center gap-2 text-white/85">
								<span>
									{todays?.closed || !todays?.opens
										? 'Closed today'
										: `Today ${formatTime(todays.opens)} – ${formatTime(todays.closes)}`}
								</span>
								<PiCaretDownBold
									className={cn(css.caret, 'text-[#b0b7bc]')}
									aria-hidden
								/>
								<span className="sr-only">Show weekly hours</span>
							</summary>
							<dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs text-white/70">
								{DAYS.map((d) => {
									const row = hoursFor(l.hours, d)
									return (
										<div
											key={d}
											className={cn(
												'contents',
												d === today && 'font-bold text-white',
											)}
										>
											<dt>{d}</dt>
											<dd>
												{!row || row.closed || !row.opens
													? 'Closed'
													: `${formatTime(row.opens)} – ${formatTime(row.closes)}`}
											</dd>
										</div>
									)
								})}
							</dl>
						</details>
					) : (
						<p className="text-white/55">Call for today’s hours</p>
					)}
				</div>
			</div>

			<div className="flex items-center gap-2 border-t border-white/10 p-4 md:px-6">
				{canOrder ? (
					<a href={order} className={cn(css.btnPrimary, 'grow')}>
						Order now
					</a>
				) : (
					<span className="grow text-xs font-bold text-[#b0b7bc] uppercase">
						Online ordering paused
					</span>
				)}
				<a
					href={directionsUrl(l)}
					target="_blank"
					rel="noopener noreferrer"
					className={css.btnGhost}
					aria-label={`Directions to Captain Jay’s ${l.title}`}
				>
					<PiNavigationArrowBold aria-hidden />
					<span className="max-[380px]:sr-only">Directions</span>
				</a>
				<Link
					href={`/locations/${l.slug}`}
					className={css.btnIcon}
					aria-label={`Store details for ${l.title}`}
				>
					<PiArrowRightBold aria-hidden />
				</Link>
			</div>
		</article>
	)
}
