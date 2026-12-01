'use client'

import dynamic from 'next/dynamic'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
	PiArrowUpRightBold,
	PiCrosshairBold,
	PiMagnifyingGlassBold,
	PiNavigationArrowBold,
	PiPhoneBold,
	PiStarBold,
	PiStarFill,
	PiStorefrontBold,
	PiXBold,
} from 'react-icons/pi'
import {
	addressLine,
	DAYS,
	directionsUrl,
	detroitNow,
	distanceMiles,
	formatTime,
	hoursFor,
	isFreshMarket,
	openStatus,
	type LocationSummary,
} from '@/lib/locations'
import css from './picker.module.css'

const LocatorMap = dynamic(() => import('@/ui/locations/locator-map'), {
	ssr: false,
	loading: () => <div className="size-full animate-pulse bg-[#f6efdf]" />,
})

const STORE_KEY = 'cj-order-store'

const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, '').slice(-10)}`

/**
 * What "Order now" does for a store, all set per store in Sanity (Locations → the store):
 * its Captain Jay's online ordering menu, or for franchise stores their DoorDash ordering page
 * Ordering always opens in a new tab so customers can come back to the store list. A store with no
 * ordering link gets a call button.
 */
function orderAction(l: LocationSummary, fallbackPhone: string) {
	const phone = l.phone || fallbackPhone
	const thirdParty = l.orderProvider === 'doordash' || l.orderProvider === 'other' || /doordash\.com|order\.online/i.test(l.orderUrl ?? '')
	const live = !!l.orderUrl && (thirdParty || l.acceptingOnlineOrders !== false)
	if (!live) return { href: telHref(phone), label: 'Call to order', external: false, call: true }
	return { href: l.orderUrl!, label: 'Order now', external: true, call: false }
}

function hoursLine(row?: { opens?: string | null; closes?: string | null; closed?: boolean | null }) {
	if (!row || row.closed || !row.opens || !row.closes) return 'Closed'
	return `${formatTime(row.opens)} – ${formatTime(row.closes)}`
}

export default function OrderPicker({
	locations,
	fallbackPhone,
	heading,
	intro,
}: {
	locations: LocationSummary[]
	fallbackPhone: string
	heading: string
	intro: string
}) {
	const [query, setQuery] = useState('')
	const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null)
	const [geo, setGeo] = useState<'idle' | 'loading' | 'denied'>('idle')
	const [active, setActive] = useState<string | null>(null)
	const [mine, setMine] = useState<string | null>(null)
	const [now, setNow] = useState<Date | null>(null)
	const input = useRef<HTMLInputElement>(null)

	useEffect(() => {
		try {
			setMine(localStorage.getItem(STORE_KEY))
		} catch {}
		setNow(new Date())
		const id = setInterval(() => setNow(new Date()), 60_000)
		return () => clearInterval(id)
	}, [])

	function toggleMine(id: string) {
		const next = mine === id ? null : id
		setMine(next)
		try {
			if (next) localStorage.setItem(STORE_KEY, next)
			else localStorage.removeItem(STORE_KEY)
		} catch {}
	}

	function locate() {
		if (!navigator.geolocation) return setGeo('denied')
		setGeo('loading')
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude })
				setGeo('idle')
			},
			() => setGeo('denied'),
			{ timeout: 10_000, maximumAge: 300_000 },
		)
	}

	const results = useMemo(() => {
		const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
		return locations
			.filter((l) => {
				const hay = [l.title, l.address, l.city, l.zip, l.storeNumber].filter(Boolean).join(' ').toLowerCase()
				return terms.every((t) => hay.includes(t.replace(/^#/, '')))
			})
			.map((l) => ({
				l,
				distance:
					origin && l.geo?.lat && l.geo?.lng ? distanceMiles(origin, { lat: l.geo.lat, lng: l.geo.lng }) : null,
			}))
			.sort(
				(a, b) =>
					Number(b.l._id === mine) - Number(a.l._id === mine) ||
					(a.distance ?? 0) - (b.distance ?? 0) ||
					Number(a.l.storeNumber ?? 999) - Number(b.l.storeNumber ?? 999),
			)
	}, [locations, query, origin, mine])

	const shown = useMemo(() => results.map((r) => r.l), [results])
	const orderFor = useMemo(() => (l: LocationSummary) => orderAction(l, fallbackPhone), [fallbackPhone])
	const today = now ? detroitNow(now).day : null

	return (
		<div className={css.root}>
			<header className={css.head}>
				<h1 className={css.title}>{heading}</h1>
				<p className={css.intro}>{intro}</p>
			</header>

			<div className={css.mapWrap}>
				<LocatorMap
					locations={shown}
					active={active}
					origin={origin}
					onSelect={(id) => {
						setActive(id)
						document.getElementById(`order-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
					}}
					orderLabel="Order now"
					fallbackOrderUrl=""
					orderFor={orderFor}
				/>
				<button type="button" className={css.locate} onClick={locate} aria-busy={geo === 'loading'}>
					<PiCrosshairBold aria-hidden />
					{geo === 'loading' ? 'Finding you…' : 'Use my location'}
				</button>
			</div>

			<div className={css.bar}>
				<label className={css.search}>
					<PiMagnifyingGlassBold aria-hidden className={css.searchIcon} />
					<span className="sr-only">Search stores by city, ZIP, street or store number</span>
					<input
						ref={input}
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
						placeholder="City, ZIP, street or store #"
						autoComplete="off"
						enterKeyHint="search"
					/>
					{query && (
						<button
							type="button"
							className={css.clear}
							aria-label="Clear search"
							onClick={() => {
								setQuery('')
								input.current?.focus()
							}}
						>
							<PiXBold aria-hidden />
						</button>
					)}
				</label>
				<p className={css.count} role="status" aria-live="polite">
					{geo === 'denied' ? (
						<span className={css.denied}>Location is off. Search your city or ZIP instead.</span>
					) : (
						<>
							<strong>{results.length}</strong> {results.length === 1 ? 'store' : 'stores'}
							{origin ? ', nearest first' : ''}
						</>
					)}
				</p>
			</div>

			{results.length === 0 ? (
				<div className={css.empty}>
					<p className={css.emptyTitle}>No stores found</p>
					<p>Try a city, a ZIP, or a store number like “118”.</p>
					<button type="button" className={css.secondary} onClick={() => setQuery('')}>
						Show all stores
					</button>
				</div>
			) : (
				<ul className={css.grid}>
					{results.map(({ l, distance }) => {
						const action = orderAction(l, fallbackPhone)
						const status = now ? openStatus(l.hours, now) : null
						const isMine = l._id === mine
						return (
							<li
								key={l._id}
								id={`order-${l._id}`}
								className={css.card}
								data-active={active === l._id}
								data-mine={isMine}
								onClick={(e) => {
									if (!(e.target as HTMLElement).closest('a, button, summary')) setActive(l._id)
								}}
							>
								{isMine && <p className={css.mineTag}>Your store</p>}
								<div className={css.cardHead}>
									<h2 className={css.name}>{l.title}</h2>
									{distance !== null ? (
										<span className={css.dist}>{distance.toFixed(1)} mi</span>
									) : (
										l.storeNumber && <span className={css.num}>#{l.storeNumber}</span>
									)}
								</div>
								<p className={css.address}>{addressLine(l)}</p>

								{l.hours?.length ? (
									<details className={css.hours}>
										<summary>
											<span className={css.status} data-open={status?.open ?? false}>
												{status?.label ?? 'Hours'}
											</span>
											{today && <span className={css.today}>{hoursLine(hoursFor(l.hours, today))}</span>}
										</summary>
										<table>
											<tbody>
												{DAYS.map((d) => (
													<tr key={d} data-today={d === today}>
														<th scope="row">{d}</th>
														<td>{hoursLine(hoursFor(l.hours, d))}</td>
													</tr>
												))}
											</tbody>
										</table>
									</details>
								) : (
									<p className={css.status}>Call for hours</p>
								)}

								<a href={telHref(l.phone || fallbackPhone)} className={css.phone}>
									<PiPhoneBold aria-hidden />
									{l.phone || fallbackPhone}
								</a>

								{(isFreshMarket(l) || l.ebt) && (
									<ul className={css.tags} aria-label="Services">
										{isFreshMarket(l) && <li>Fresh Market</li>}
										{l.ebt && <li>EBT</li>}
									</ul>
								)}

								<div className={css.actions}>
									<button
										type="button"
										className={css.star}
										aria-pressed={isMine}
										aria-label={isMine ? `Forget ${l.title} as your store` : `Save ${l.title} as your store`}
										title={isMine ? 'Your store' : 'Save as your store'}
										onClick={() => toggleMine(l._id)}
									>
										{isMine ? <PiStarFill aria-hidden /> : <PiStarBold aria-hidden />}
									</button>
									<a
										href={action.href}
										className={action.call ? css.secondary : css.order}
										{...(action.external && { target: '_blank', rel: 'noopener' })}
									>
										{action.call && <PiPhoneBold aria-hidden />}
										{action.label}
										{action.external && (
											<>
												<PiArrowUpRightBold aria-hidden className={css.ext} />
												<span className="sr-only"> (opens in a new tab)</span>
											</>
										)}
									</a>
								</div>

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
					})}
				</ul>
			)}
		</div>
	)
}
