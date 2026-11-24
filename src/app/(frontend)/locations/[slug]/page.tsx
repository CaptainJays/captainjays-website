import type { Metadata } from 'next'
import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
	PiArrowUpRightBold,
	PiCaretRightBold,
	PiClockFill,
	PiMapPinFill,
	PiNavigationArrowFill,
	PiPhoneFill,
	PiStorefrontFill,
} from 'react-icons/pi'
import { BRAND } from '@/content/site'
import {
	addressLine,
	directionsHref,
	getLocation,
	getLocations,
	locationPath,
	orderHref,
	orderLabel,
	SERVICES,
	telHref,
	type StoreLocation,
} from '@/lib/locations'
import { openingHoursSpecification } from '@/lib/store-hours'
import FoodArt from '@/ui/brand/food-art'
import { Spark } from '@/ui/brand/headline'
import Img from '@/ui/img'
import HoursTable from '@/ui/locations/hours-table'
import OpenBadge from '@/ui/locations/open-badge'
import StoreCard from '@/ui/locations/store-card'
import Tilt from '@/ui/motion/tilt'

type Props = { params: Promise<{ slug: string }> }

const base = () => (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')
const shortName = (l: StoreLocation) => l.crossStreets || l.name.replace(/^Captain Jay'?s\s*/i, '')

export async function generateStaticParams() {
	const locations = await getLocations()
	return locations.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params
	const l = await getLocation(slug)
	if (!l) return {}
	const where = [shortName(l), l.city].filter(Boolean).join(', ')
	const title = stegaClean(l.metaTitle) || `Captain Jay's ${where} | Fish & Chicken`
	const description =
		stegaClean(l.description)?.slice(0, 158) ||
		`Order lemon pepper chicken, fried fish, wings and shrimp from Captain Jay's ${where}${l.street ? ` at ${l.street}` : ''}. Hours, directions, phone and online ordering.`
	return {
		title,
		description,
		alternates: { canonical: locationPath(l) },
		openGraph: {
			title,
			description,
			url: `${base()}${locationPath(l)}`,
			images: [`${base()}/api/og?title=${encodeURIComponent(`Captain Jay's ${shortName(l)} – ${l.city ?? 'Michigan'}`)}`],
		},
	}
}

export default async function LocationPage({ params }: Props) {
	const { slug } = await params
	return <CachedLocation slug={slug} />
}

async function CachedLocation({ slug }: { slug: string }) {
	'use cache'
	const [l, all] = await Promise.all([getLocation(slug), getLocations()])
	if (!l) notFound()

	const nearby = nearestStores(l, all, 3)
	const address = addressLine(l)
	const services = (l.services ?? []).map((s) => SERVICES.find((x) => x.value === s)?.title ?? s)
	const mapQuery =
		l.geo?.lat && l.geo?.lng
			? `${l.geo.lat},${l.geo.lng}`
			: `Captain Jay's Fish & Chicken, ${address || `${l.crossStreets}, ${l.city}, ${l.state}`}`
	const comingSoon = l.status === 'coming-soon'
	const delivery = [
		['DoorDash', l.doordash],
		['Uber Eats', l.ubereats],
		['Grubhub', l.grubhub],
	].filter(([, href]) => href) as [string, string][]

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': ['Restaurant', 'FoodEstablishment'],
			'@id': `${base()}${locationPath(l)}#restaurant`,
			name: `Captain Jay's Fish & Chicken – ${shortName(l)}`,
			branchCode: l.storeNumber || undefined,
			parentOrganization: { '@id': `${base()}/#organization` },
			url: `${base()}${locationPath(l)}`,
			image: l.image?.asset?.url || `${base()}/api/og?title=${encodeURIComponent(`Captain Jay's ${shortName(l)}`)}`,
			telephone: l.phone || undefined,
			priceRange: BRAND.priceRange,
			servesCuisine: BRAND.cuisine,
			acceptsReservations: false,
			hasMenu: `${base()}/menu`,
			address: {
				'@type': 'PostalAddress',
				streetAddress: l.street || undefined,
				addressLocality: l.city || undefined,
				addressRegion: l.state || 'MI',
				postalCode: l.zip || undefined,
				addressCountry: 'US',
			},
			geo: l.geo?.lat && l.geo?.lng ? { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng } : undefined,
			openingHoursSpecification: l.hours?.length ? openingHoursSpecification(l.hours) : undefined,
			hasMap: directionsHref(l),
			potentialAction: l.orderUrl
				? {
						'@type': 'OrderAction',
						target: {
							'@type': 'EntryPoint',
							urlTemplate: orderHref(l),
							actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'],
						},
						deliveryMethod: ['http://purl.org/goodrelations/v1#DeliveryModePickUp'],
					}
				: undefined,
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base()}/` },
				{ '@type': 'ListItem', position: 2, name: 'Locations', item: `${base()}/locations` },
				{ '@type': 'ListItem', position: 3, name: shortName(l), item: `${base()}${locationPath(l)}` },
			],
		},
	]

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

			<section className="theme-blue wave-bottom relative isolate overflow-hidden pb-10">
				<div aria-hidden className="absolute inset-0 -z-10">
					<div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_40%,color-mix(in_oklab,var(--color-brand-400)_70%,transparent),transparent_70%)]" />
					<div className="texture-dots absolute inset-0 opacity-40" />
				</div>
				<div className="section grid items-center gap-10 pt-8 md:pt-12 lg:grid-cols-[1.3fr_1fr]">
					<div className="space-y-6">
						<nav aria-label="Breadcrumb" data-reveal>
							<ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
								<li>
									<Link href="/" className="text-current no-underline hover:text-gold">Home</Link>
								</li>
								<PiCaretRightBold aria-hidden className="size-3" />
								<li>
									<Link href="/locations" className="text-current no-underline hover:text-gold">Locations</Link>
								</li>
								<PiCaretRightBold aria-hidden className="size-3" />
								<li aria-current="page" className="font-bold text-white">{shortName(l)}</li>
							</ol>
						</nav>
						<p data-reveal className="technical inline-flex items-center gap-2 text-sm text-gold">
							<Spark className="size-4" />
							{[l.city, l.storeNumber && `Store #${l.storeNumber}`].filter(Boolean).join(' · ')}
						</p>
						<h1 data-reveal="blur" className="h1" style={{ '--i': 1 }}>
							Captain Jay&apos;s <span className="text-gold">{shortName(l)}</span>
						</h1>
						<div data-reveal style={{ '--i': 2 }} className="space-y-3 text-lg">
							{address && (
								<p className="flex items-start gap-2">
									<PiMapPinFill className="mt-1 shrink-0 text-gold" aria-hidden />
									{address}
								</p>
							)}
							<OpenBadge hours={l.hours} className="bg-white text-ink" />
						</div>
						<div data-reveal style={{ '--i': 3 }} className="flex flex-wrap gap-3">
							{comingSoon ? (
								<span className="action-gold pointer-events-none">Coming soon</span>
							) : (
								<a href={orderHref(l)} className="action-red px-8 py-4 text-lg" data-track="order_click" data-store={l.storeNumber ?? undefined}>
									{orderLabel(l)} <PiArrowUpRightBold aria-hidden />
								</a>
							)}
							{l.phone && (
								<a href={telHref(l.phone)} className="action-outline">
									<PiPhoneFill aria-hidden /> {l.phone}
								</a>
							)}
							<a href={directionsHref(l)} target="_blank" rel="noopener" className="action-outline">
								<PiNavigationArrowFill aria-hidden /> Directions
							</a>
						</div>
					</div>

					<div data-reveal="zoom" className="relative mx-auto w-full max-w-md">
						<Tilt max={10}>
							{l.image?.asset ? (
								<Img
									image={l.image}
									width={720}
									loading="eager"
									alt={stegaClean(l.image.alt) || `Captain Jay's ${shortName(l)} storefront`}
									className="tilt-pop aspect-[4/3] w-full rounded-(--radius-card) object-cover shadow-2xl ring-8 ring-white/15"
								/>
							) : (
								<div className="tilt-pop relative grid aspect-square place-items-center">
									<div aria-hidden className="absolute inset-[6%] rounded-full bg-gold" />
									<FoodArt kind="fish" className="relative w-3/4 animate-float" />
								</div>
							)}
						</Tilt>
					</div>
				</div>
			</section>

			<section className="section grid gap-6 lg:grid-cols-3">
				<div data-reveal className="card space-y-4 p-7">
					<h2 className="h4 flex items-center gap-2">
						<PiClockFill className="text-brand" aria-hidden /> Hours
					</h2>
					{l.hours?.length ? (
						<HoursTable hours={l.hours} />
					) : (
						<p className="text-ink/70">
							Hours coming soon.{' '}
							{l.phone ? (
								<>
									Call <a href={telHref(l.phone)} className="link">{l.phone}</a> for today&apos;s hours.
								</>
							) : (
								<>Check Google Maps for today&apos;s hours.</>
							)}
						</p>
					)}
					{l.hoursNote && <p className="text-sm text-ink/60">{stegaClean(l.hoursNote)}</p>}
				</div>

				<div data-reveal style={{ '--i': 1 }} className="card space-y-5 p-7">
					<h2 className="h4 flex items-center gap-2">
						<PiStorefrontFill className="text-brand" aria-hidden /> At this store
					</h2>
					{!!services.length && (
						<ul className="flex flex-wrap gap-2">
							{services.map((s) => (
								<li key={s} className="rounded-full bg-cream px-3.5 py-1.5 text-sm font-bold text-navy">
									{s}
								</li>
							))}
						</ul>
					)}
					<p className="text-ink/75">
						{stegaClean(l.description) ||
							`Craving fish and chicken near ${shortName(l)}${l.city ? ` in ${l.city}` : ''}? Captain Jay's fries our world-famous lemon pepper chicken, whiting, perch, catfish, wings and jumbo shrimp fresh to order. Shop the fresh market to cook at home, or let us fry it for you.`}
					</p>
					{!!delivery.length && (
						<div className="space-y-2">
							<p className="technical text-xs text-ink/60">Delivery</p>
							<div className="flex flex-wrap gap-2">
								{delivery.map(([label, href]) => (
									<a key={label} href={href} target="_blank" rel="noopener" className="ghost px-4 py-2 text-sm">
										{label} <PiArrowUpRightBold aria-hidden />
									</a>
								))}
							</div>
						</div>
					)}
				</div>

				<div data-reveal style={{ '--i': 2 }} className="card overflow-hidden">
					<iframe
						title={`Map of Captain Jay's ${shortName(l)}`}
						src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						className="block h-full min-h-80 w-full border-0"
					/>
				</div>
			</section>

			{!!nearby.length && (
				<section className="section space-y-8 pt-0">
					<h2 data-reveal className="h3 text-center">
						More stores <em className="text-brand not-italic">nearby</em>
					</h2>
					<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{nearby.map((s, i) => (
							<li key={s._id} data-reveal style={{ '--i': i }}>
								<StoreCard store={s} />
							</li>
						))}
					</ul>
					<p className="text-center">
						<Link href="/locations" className="action-outline">
							All locations
						</Link>
					</p>
				</section>
			)}
		</>
	)
}

function nearestStores(l: StoreLocation, all: StoreLocation[], n: number) {
	const others = all.filter((x) => x._id !== l._id && x.status !== 'closed')
	if (l.geo?.lat && l.geo?.lng) {
		const d = (x: StoreLocation) =>
			x.geo?.lat && x.geo?.lng ? (x.geo.lat - l.geo!.lat!) ** 2 + ((x.geo.lng - l.geo!.lng!) * 0.75) ** 2 : 1e9
		return [...others].sort((a, b) => d(a) - d(b)).slice(0, n)
	}
	const same = others.filter((x) => x.city === l.city)
	const region = others.filter((x) => x.city !== l.city && x.region === l.region)
	return [...same, ...region].slice(0, n)
}
