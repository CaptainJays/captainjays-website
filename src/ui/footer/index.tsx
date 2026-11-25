import { PortableText } from 'next-sanity'
import Link from 'next/link'
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa6'
import { PiEnvelopeSimpleFill, PiPhoneFill } from 'react-icons/pi'
import { BRAND, FOOTER_NAV } from '@/content/site'
import { getLocations, telHref } from '@/lib/locations'
import CustomHTML from '@/modules/custom-html'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import OrderButton from '@/ui/locations/order-button'
import Logo from '@/ui/logo'
import SocialNavigation from '@/ui/social-navigation'
import SanityLink, { type SanityLinkType } from '../sanity-link'
import Navigation from './navigation'

export async function DynamicFooter() {
	const { perspective, stega } = await getDynamicFetchOptions()
	return <CachedFooter perspective={perspective} stega={stega} />
}

export default async function Footer(props: DynamicFetchOptions) {
	return <CachedFooter {...props} />
}

const SOCIAL_ICON = (url: string) =>
	url.includes('facebook') ? FaFacebook
	: url.includes('instagram') ? FaInstagram
	: url.includes('tiktok') ? FaTiktok
	: url.includes('youtube') ? FaYoutube
	: FaLinkedinIn

async function CachedFooter({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const [site, locations] = await Promise.all([getSite({ perspective, stega }), getLocations({ perspective, stega })])
	const blurb = site?.footer?.blurb
	const phone = site?.business?.phone || BRAND.phone
	const email = site?.business?.email || BRAND.email
	const cities = [...new Set(locations.map((l) => l.city).filter(Boolean))].sort() as string[]

	return (
		<footer className="relative mt-28 overflow-x-clip bg-navy text-white">
			{/* order strip */}
			<div className="section relative py-0 md:py-0">
				<div className="relative -mt-20 overflow-hidden rounded-(--radius-card) bg-flame px-6 py-8 shadow-2xl md:flex md:items-center md:justify-between md:px-12">
					<div aria-hidden className="texture-dots absolute inset-0 opacity-25" />
					<div className="relative">
						<p className="h2">Hungry yet?</p>
						<p className="mt-1 text-lg opacity-90">Fried fresh, ready for pickup at your nearest store.</p>
					</div>
					<div className="relative mt-5 flex items-center gap-4 md:mt-0">
						<OrderButton className="bg-white px-8 py-4 text-flame hover:bg-gold hover:text-navy" />
					</div>
				</div>
			</div>

			<div className="section grid gap-12 pt-14 md:grid-cols-[1.2fr_2fr] md:pt-16">
				<div className="space-y-5">
					<Logo variant="light" className="[&_img]:h-[3lh]" perspective={perspective} stega={stega} />
					<p className="font-display text-2xl tracking-wide text-gold uppercase">{site?.tagline || BRAND.tagline}</p>
					{blurb ? (
						<div className="prose text-white/80">
							<PortableText
								value={blurb}
								components={{ types: { 'custom-html': ({ value }) => <CustomHTML {...value} /> } }}
							/>
						</div>
					) : (
						<p className="max-w-sm text-white/75">
							Detroit&apos;s fish &amp; chicken market since 2003. World-famous lemon pepper chicken, fresh seafood and
							everyday essentials.
						</p>
					)}
					<ul className="space-y-2 text-sm">
						<li>
							<a href={telHref(phone)} className="inline-flex items-center gap-2 text-white no-underline hover:text-gold">
								<PiPhoneFill className="text-gold" aria-hidden /> {phone}
							</a>
						</li>
						<li>
							<a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-white no-underline hover:text-gold">
								<PiEnvelopeSimpleFill className="text-gold" aria-hidden /> {email}
							</a>
						</li>
					</ul>
					{site?.social?.items?.length ? (
						<SocialNavigation
							className="flex items-center gap-3 text-xl [&_a]:grid [&_a]:size-11 [&_a]:place-items-center [&_a]:rounded-full [&_a]:bg-white/10 [&_a]:hover:bg-gold [&_a]:hover:text-navy"
							perspective={perspective}
							stega={stega}
						/>
					) : (
						<ul className="flex items-center gap-3 text-xl">
							{(site?.business?.sameAs?.length ? site.business.sameAs : BRAND.sameAs).map((url) => {
								const Icon = SOCIAL_ICON(url)
								return (
									<li key={url}>
										<a
											href={url}
											target="_blank"
											rel="noopener me"
											aria-label={new URL(url).hostname.replace('www.', '')}
											className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold hover:text-navy"
										>
											<Icon aria-hidden />
										</a>
									</li>
								)
							})}
						</ul>
					)}
				</div>

				<div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
					{site?.footer?.items?.length ? (
						<div className="sm:col-span-2 lg:col-span-3 [&_a]:text-white/80 [&_a:hover]:text-gold">
							<Navigation perspective={perspective} stega={stega} />
						</div>
					) : (
						FOOTER_NAV.map((group) => (
							<nav key={group.title} aria-label={group.title}>
								<p className="technical mb-3 text-xs text-gold">{group.title}</p>
								<ul className="space-y-2">
									{group.links.map((l) => (
										<li key={l.href}>
											<Link href={l.href} className="text-white/80 no-underline hover:text-gold">
												{l.label}
											</Link>
										</li>
									))}
								</ul>
							</nav>
						))
					)}
					{!!cities.length && (
						<nav aria-label="Stores by city">
							<p className="technical mb-3 text-xs text-gold">Stores in</p>
							<ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
								{cities.map((city) => (
									<li key={city}>
										<Link href={`/locations?q=${encodeURIComponent(city)}`} className="text-white/70 no-underline hover:text-gold">
											{city}
										</Link>
									</li>
								))}
							</ul>
						</nav>
					)}
				</div>
			</div>

			<div className="border-t border-white/10">
				<div className="section flex flex-col items-center justify-between gap-3 py-6 text-sm text-white/60 md:flex-row md:py-6">
					{site?.copyright ? (
						<div className="[&_a]:link copyright">
							<PortableText value={site.copyright} />
						</div>
					) : (
						<p>
							© {new Date().getFullYear()} {BRAND.name}. All rights reserved.
						</p>
					)}
					{site?.bottom?.items && (
						<ul className="flex flex-wrap gap-x-4">
							{site.bottom.items.map((item, i) => (
								<li key={`${item._key}-${i}`}>
									<SanityLink link={item as SanityLinkType} className="text-current hover:underline" />
								</li>
							))}
						</ul>
					)}
				</div>
			</div>
			<div aria-hidden className="overflow-hidden">
				<p
					className="footer-wordmark pointer-events-none pt-6 font-display text-[clamp(4rem,15vw,15rem)] leading-[0.85] whitespace-nowrap text-transparent uppercase select-none [-webkit-text-stroke:1.5px_rgb(247_195_27/0.35)]"
				>
					You buy, we fry<sup className="text-[0.3em]">®</sup>
				</p>
			</div>
		</footer>
	)
}
