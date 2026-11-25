import type { Metadata } from 'next'
import { stegaClean } from 'next-sanity'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import {
	PiCheckCircleBold,
	PiNavigationArrowBold,
	PiPhoneBold,
} from 'react-icons/pi'
import { BRAND, orderUrl } from '@/lib/brand'
import { dev } from '@/lib/env'
import {
	addressLine,
	DAYS,
	directionsUrl,
	distanceMiles,
	formatTime,
	hoursFor,
	isFreshMarket,
} from '@/lib/locations'
import { cn } from '@/lib/utils'
import {
	getDynamicFetchOptions,
	sanityFetchStaticParams,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import Img from '@/ui/img'
import Loading from '@/ui/loading'
import LocationCard from '@/ui/locations/location-card'
import { OpenStatus, TodayMarker } from '@/ui/locations/open-status'
import MenuCard from '@/ui/menu-card'
import { absoluteUrl, BreadcrumbSchema, JsonLd } from '@/ui/schema'
import { getLocation, type LocationDetail } from '../data'
import { FALLBACK_LOCATIONS } from '../stores'
import { groq } from 'next-sanity'

type Props = PageProps<'/locations/[slug]'>

export default async function Page({ params }: Props) {
	const { slug } = await params
	const { isEnabled } = await draftMode()
	if (isEnabled || dev) {
		return (
			<Suspense fallback={<Loading className="section" />}>
				<Dynamic slug={slug} />
			</Suspense>
		)
	}
	return <Cached slug={slug} perspective="published" stega={false} />
}

async function Dynamic({ slug }: { slug: string }) {
	const options = await getDynamicFetchOptions()
	return <Cached slug={slug} {...options} />
}

const SERVICE_LABELS: Record<string, string> = {
	pickup: 'Pickup',
	delivery: 'Delivery',
	catering: 'Catering orders',
	'mini-mart': 'Mini mart & groceries',
	rewards: 'Captain Jay’s Rewards',
}

function faqsFor(l: LocationDetail, fresh: boolean) {
	const name = `Captain Jay’s ${l.title}`
	const sample = hoursFor(l.hours, 'Friday')
	const generated = [
		{
			question: `Does ${name} accept EBT?`,
			answer: l.ebt
				? `Yes. ${name} is a Fresh Market store and accepts EBT on eligible fresh, uncooked items like raw fish, shrimp and chicken. Hot prepared food and combos can’t be bought with EBT.`
				: `${name} is a fried restaurant and does not take EBT. EBT is accepted at participating Captain Jay’s Fresh Market stores — see the locations page for the nearest one.`,
		},
		{
			question: `What are the hours at ${name}?`,
			answer: sample?.opens
				? `${name} is usually open ${formatTime(sample.opens)} to ${formatTime(sample.closes)}. See the full weekly hours on this page. Holiday hours may vary.`
				: `See the weekly hours on this page or call ${l.phone ?? 'the store'}.`,
		},
		{
			question: `Can I order online from ${name}?`,
			answer:
				l.acceptingOnlineOrders !== false
					? `Yes. Tap “Order here” to order pickup or delivery from ${name} through the Captain Jay’s ordering site or app.`
					: `Online ordering is paused at this store right now. Call ${l.phone ?? 'the store'} or visit in person.`,
		},
		...(fresh
			? [
					{
						question: 'What does “You Buy, We Fry” mean?',
						answer:
							'Pick out fresh fish, shrimp or chicken at the Fresh Market counter and buy it by the piece. Take it home raw, or have our kitchen season and fry it for you while you wait for a small frying fee per item.',
					},
				]
			: []),
	]
	const custom = (l.faqs ?? []).filter((f) => f.question && f.answer) as {
		question: string
		answer: string
	}[]
	return [...custom, ...generated]
}

async function Cached({ slug, ...options }: { slug: string } & DynamicFetchOptions) {
	'use cache'
	const [{ location: l, all, favorites }, site] = await Promise.all([
		getLocation({ slug, ...options }),
		getSite({ perspective: 'published', stega: false }),
	])
	if (!l) notFound()

	const fresh = isFreshMarket(l)
	const order = l.orderUrl || orderUrl(site)
	const canOrder = l.acceptingOnlineOrders !== false
	const fullAddress = addressLine(l)
	const faqs = faqsFor(l, fresh)
	const nearby = l.geo?.lat
		? all
				.filter((o) => o._id !== l._id && o.geo?.lat)
				.map((o) => ({
					o,
					d: distanceMiles(
						{ lat: l.geo!.lat!, lng: l.geo!.lng! },
						{ lat: o.geo!.lat!, lng: o.geo!.lng! },
					),
				}))
				.sort((a, b) => a.d - b.d)
				.slice(0, 3)
		: []
	const phoneHref = l.phone ? `tel:+1${l.phone.replace(/\D/g, '')}` : null
	const services = [...(l.services ?? [])]

	return (
		<>
			<header className={cn(fresh ? 'bg-cream text-navy' : 'bg-blue on-dark text-white')}>
				<div className="section grid gap-10 pt-10 pb-12 md:pt-14 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end">
					<div className="space-y-5">
						<nav aria-label="Breadcrumb" className="text-sm font-semibold">
							<Link href="/" className="hover:underline">Home</Link> /{' '}
							<Link href="/locations" className="hover:underline">Locations</Link> /{' '}
							<span aria-current="page">{l.city}</span>
						</nav>
						<div className="flex flex-wrap gap-2">
							<span className={cn('rounded-full px-3 py-1 text-xs font-extrabold tracking-[0.1em] uppercase', fresh ? 'bg-seafoam-deep text-white' : 'bg-gold text-navy')}>
								{fresh ? 'Fresh Market · You Buy, We Fry®' : 'Fish & Chicken'}
							</span>
							{l.ebt && (
								<span className="bg-white text-seafoam-deep rounded-full px-3 py-1 text-xs font-extrabold tracking-[0.1em] uppercase">
									EBT accepted
								</span>
							)}
						</div>
						<h1 className="h0">
							{l.title}
							<span className="block text-[0.5em] leading-tight">
								Captain Jay’s {l.city}
							</span>
						</h1>
						<address className="text-lg not-italic">{fullAddress}</address>
						<OpenStatus hours={l.hours} />
						<div className="flex flex-wrap gap-3 pt-1">
							{canOrder ? (
								<a href={order} className="action">Order here</a>
							) : (
								<span className="rounded-full bg-white/90 px-4 py-3 text-sm font-bold text-navy">
									Online ordering paused — call or visit
								</span>
							)}
							<a href={directionsUrl(l)} target="_blank" rel="noopener" className={cn('action-outline', !fresh && 'border-white/60')}>
								<PiNavigationArrowBold aria-hidden /> Directions
							</a>
							{phoneHref && (
								<a href={phoneHref} className={cn('action-outline', !fresh && 'border-white/60')}>
									<PiPhoneBold aria-hidden /> {l.phone}
								</a>
							)}
						</div>
					</div>
					{l.image?.asset && (
						<Img
							image={l.image}
							width={900}
							sizes="(min-width: 1024px) 26rem, 100vw"
							alt={stegaClean(l.image.alt) || `Captain Jay’s ${l.title}`}
							loading="eager"
							className="aspect-[4/3] w-full rounded-3xl object-cover"
						/>
					)}
				</div>
			</header>

			<div className="section grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
				<div className="space-y-10">
					<section aria-labelledby="hours" className="space-y-4">
						<h2 id="hours" className="h2">Hours</h2>
						{l.hours?.length ? (
							<table className="w-full text-left">
								<caption className="sr-only">Weekly hours, Eastern Time</caption>
								<tbody>
									{DAYS.map((day) => {
										const row = hoursFor(l.hours, day)
										return (
											<TodayMarker key={day} day={day}>
												<th scope="row" className="py-2.5 pl-3 font-semibold">{day}</th>
												<td className="py-2.5 tabular-nums">
													{!row || row.closed ? 'Closed' : `${formatTime(row.opens)} – ${formatTime(row.closes)}`}
												</td>
											</TodayMarker>
										)
									})}
								</tbody>
							</table>
						) : (
							<p>Call the store for today’s hours.</p>
						)}
						<p className="text-navy/65 text-sm">{l.hoursNote || 'Holiday hours may vary. Call ahead to confirm.'}</p>
					</section>

					<section aria-labelledby="services" className="space-y-4">
						<h2 id="services" className="h2">At this store</h2>
						<ul className="grid gap-2 sm:grid-cols-2">
							{[
								fresh ? 'Fresh fish, shrimp & chicken by the piece' : 'Hot fish & chicken, fried to order',
								...(fresh ? ['You Buy, We Fry® frying service'] : []),
								...(l.ebt ? ['EBT accepted on eligible fresh items'] : []),
								...(canOrder ? ['Online ordering for pickup'] : []),
								...services.filter((s) => s !== 'pickup').map((s) => SERVICE_LABELS[s] ?? s),
							].map((label) => (
								<li key={label} className="flex items-start gap-2">
									<PiCheckCircleBold className="text-blue mt-0.5 size-5 shrink-0" aria-hidden />
									{label}
								</li>
							))}
						</ul>
					</section>

					{l.about && (
						<section aria-labelledby="about" className="space-y-3">
							<h2 id="about" className="h2">About Captain Jay’s {l.title}</h2>
							<p className="text-lg leading-relaxed">{l.about}</p>
						</section>
					)}
				</div>

				<div className="space-y-10">
					{l.geo?.lat && (
						<iframe
							title={`Map of Captain Jay’s ${l.title}`}
							src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&ll=${l.geo.lat},${l.geo.lng}&z=15&output=embed`}
							loading="lazy"
							referrerPolicy="no-referrer-when-downgrade"
							className="bg-mist aspect-[4/3] w-full rounded-3xl border-0"
						/>
					)}

					<section aria-labelledby="faq" className="space-y-4">
						<h2 id="faq" className="h2">Questions</h2>
						<div className="divide-y divide-navy/10 border-y border-navy/10">
							{faqs.map((faq) => (
								<details key={faq.question} className="accordion group py-1">
									<summary className="py-4 text-lg font-bold">
										{faq.question}
										<span aria-hidden className="text-blue text-2xl leading-none transition-transform group-open:rotate-45">+</span>
									</summary>
									<p className="pb-4 leading-relaxed">{faq.answer}</p>
								</details>
							))}
						</div>
					</section>
				</div>
			</div>

			{favorites?.length > 0 && (
				<section aria-labelledby="favorites" className="bg-blue on-dark text-white">
					<div className="section space-y-8">
						<div className="flex flex-wrap items-end justify-between gap-4">
							<h2 id="favorites" className="h1">Crowd favorites</h2>
							<Link href={fresh ? '/menu/fresh' : '/menu/fried'} className="action-outline border-white/60">
								Full menu
							</Link>
						</div>
						<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
							{favorites.map((item) => (
								<li key={item._id}>
									<MenuCard item={item} orderHref={order} />
								</li>
							))}
						</ul>
					</div>
				</section>
			)}

			{nearby.length > 0 && (
				<section aria-labelledby="nearby" className="section space-y-6">
					<h2 id="nearby" className="h2">Nearby stores</h2>
					<ul className="grid gap-4 md:grid-cols-3">
						{nearby.map(({ o, d }) => (
							<li key={o._id}>
								<LocationCard location={o} distance={d} fallbackOrderUrl={orderUrl(site)} className="h-full" />
							</li>
						))}
					</ul>
				</section>
			)}

			<BreadcrumbSchema
				items={[
					{ name: 'Home', path: '/' },
					{ name: 'Locations', path: '/locations' },
					{ name: `${l.title}, ${l.city}`, path: `/locations/${l.slug}` },
				]}
			/>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': fresh ? ['Restaurant', 'GroceryStore'] : 'Restaurant',
					'@id': absoluteUrl(`/locations/${l.slug}#restaurant`),
					name: `${BRAND.name} — ${stegaClean(l.title)}`,
					brand: { '@id': absoluteUrl('/#organization') },
					url: absoluteUrl(`/locations/${l.slug}`),
					telephone: stegaClean(l.phone),
					servesCuisine: ['Fried Chicken', 'Seafood', 'Fish', 'Cajun'],
					priceRange: '$',
					acceptsReservations: false,
					menu: absoluteUrl(fresh ? '/menu/fresh' : '/menu/fried'),
					...(l.image?.asset && { image: l.image.asset.url }),
					paymentAccepted: ['Cash', 'Credit Card', ...(l.ebt ? ['EBT'] : [])].join(', '),
					address: {
						'@type': 'PostalAddress',
						streetAddress: stegaClean(l.address),
						addressLocality: stegaClean(l.city),
						addressRegion: stegaClean(l.state),
						postalCode: stegaClean(l.zip),
						addressCountry: 'US',
					},
					...(l.geo?.lat && {
						geo: { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng },
					}),
					...(canOrder && {
						potentialAction: {
							'@type': 'OrderAction',
							target: { '@type': 'EntryPoint', urlTemplate: order, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
							deliveryMethod: ['http://purl.org/goodrelations/v1#DeliveryModePickUp'],
						},
					}),
					openingHoursSpecification: (l.hours ?? [])
						.filter((r) => !r.closed && r.opens && r.closes)
						.map((r) => ({
							'@type': 'OpeningHoursSpecification',
							dayOfWeek: r.days,
							opens: r.opens,
							closes: r.closes,
						})),
				}}
			/>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'FAQPage',
					mainEntity: faqs.map((f) => ({
						'@type': 'Question',
						name: f.question,
						acceptedAnswer: { '@type': 'Answer', text: f.answer },
					})),
				}}
			/>
		</>
	)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params
	const { location: l } = await getLocation({ slug, perspective: 'published', stega: false })
	if (!l) return {}
	const fresh = isFreshMarket(l)
	const title = `${l.title}, ${l.city} — ${fresh ? 'Fresh Market & ' : ''}Fish & Chicken`
	const description = `Captain Jay’s ${l.title}, ${addressLine(l)}. ${
		fresh ? 'Fresh seafood & chicken, You Buy, We Fry®' : 'Fried fish, wings, tenders & shrimp'
	}${l.ebt ? ', EBT accepted' : ''}. Hours, directions and online ordering.`
	return {
		title,
		description,
		alternates: { canonical: `/locations/${slug}` },
		openGraph: { title, description, url: `/locations/${slug}` },
	}
}

export async function generateStaticParams() {
	try {
		const slugs = (await sanityFetchStaticParams({
			query: groq`*[_type == 'location' && defined(slug.current)]{ 'slug': slug.current }`,
		})) as { slug: string }[]
		if (slugs?.length) return slugs
	} catch (error) {
		console.warn('[locations] Sanity unavailable, prerendering built-in stores', error)
	}
	return FALLBACK_LOCATIONS.map(({ slug }) => ({ slug }))
}
