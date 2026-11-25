import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { VscChevronDown } from 'react-icons/vsc'
import { cn } from '@/lib/utils'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { Cta, LinkList } from '@/sanity/types'
import HoverDetails from '@/ui/details/hover-details'
import Logo from '@/ui/logo'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import MobileToggle from './mobile-toggle'
import Wrapper from './wrapper'

export async function DynamicHeader() {
	const { perspective, stega } = await getDynamicFetchOptions()
	return <CachedHeader perspective={perspective} stega={stega} />
}

export default async function Header(props: DynamicFetchOptions) {
	return <CachedHeader {...props} />
}

type NavItem = (SanityLinkType | (LinkList & { _type: 'link.list' })) & {
	_key: string
}

async function CachedHeader({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const site = await getSite({ perspective, stega })
	const items = (site?.header?.items ?? []) as NavItem[]
	const ctas = (site?.ctas ?? []) as (Cta & { _key: string })[]
	// "Order now" opens our own store picker; each store there links to its ordering page
	const fallbackCta = { label: 'Order now', type: 'external', external: '/locations' }

	const primary = ctas[0]?.link ?? fallbackCta

	// Rewards is a built-in page, so it stays in the nav even before Sanity lists it
	const hasRewards = items.some(
		(item) => item._type !== 'link.list' && /rewards/i.test(stegaClean((item as any).label ?? '') || ''),
	)

	return (
		<Wrapper className="layout-header pointer-events-none sticky top-0 z-30 px-3 pt-3 md:px-5 md:pt-4">
			<div className="pointer-events-auto relative z-2 mx-auto flex h-16 max-w-7xl items-center gap-2 rounded-full bg-white/95 pr-2 pl-5 text-navy shadow-[0_10px_30px_-12px_rgb(7_26_51/0.35)] ring-1 ring-navy/5 backdrop-blur-md md:h-[4.25rem] md:gap-4 md:pl-6">
				<Logo
					className="h-11 shrink-0 md:h-12 [&_img]:h-full [&_img]:w-auto"
					perspective={perspective}
					stega={stega}
				/>

				<nav aria-label="Main" className="hidden grow items-center justify-center gap-1 lg:flex">
					{items.map((item) =>
						item._type === 'link.list' ? (
							<DesktopDropdown key={item._key} item={item as LinkList & { _key: string }} />
						) : (
							<SanityLink
								key={item._key}
								link={item as SanityLinkType}
								className="rounded-full px-3.5 py-2 text-[0.8rem] font-extrabold tracking-[0.06em] uppercase transition-colors hover:bg-navy/6"
							/>
						),
					)}
					{!hasRewards && (
						<Link
							href="/rewards"
							className="rounded-full px-3.5 py-2 text-[0.8rem] font-extrabold tracking-[0.06em] uppercase transition-colors hover:bg-navy/6"
						>
							Rewards
						</Link>
					)}
				</nav>

				<div className="ml-auto flex items-center gap-2 lg:ml-0">
					<SanityLink link={primary as SanityLinkType} className="action min-h-11 px-5 max-[380px]:px-4" />
					<MobileToggle />
				</div>
			</div>

			{/* mobile + tablet sheet */}
			<div
				id="mobile-menu"
				className="bg-navy on-dark header-not-open:invisible header-not-open:opacity-0 header-not-open:-translate-y-4 pointer-events-auto fixed inset-0 z-1 overflow-y-auto px-6 pt-28 pb-10 text-white transition-[opacity,translate,visibility] duration-300 lg:hidden"
			>
				<nav aria-label="Main (mobile)" className="mx-auto flex max-w-md flex-col">
					{items.map((item) =>
						item._type === 'link.list' ? (
							<div key={item._key} className="border-b border-white/15 py-3">
								<p className="technical text-white/60">
									{stegaClean((item as LinkList).link?.label) || 'Menu'}
								</p>
								<ul className="mt-1">
									{(item as LinkList).links?.map((link, i) => (
										<li key={i}>
											<SanityLink
												link={link as SanityLinkType}
												className="h2 block py-1.5 text-white hover:text-gold"
											/>
										</li>
									))}
								</ul>
							</div>
						) : (
							<SanityLink
								key={item._key}
								link={item as SanityLinkType}
								className="h2 block border-b border-white/15 py-4 text-white hover:text-gold"
							/>
						),
					)}
					{!hasRewards && (
						<Link href="/rewards" className="h2 block border-b border-white/15 py-4 text-white hover:text-gold">
							Rewards
						</Link>
					)}
					<SanityLink link={primary as SanityLinkType} className="action mt-8 w-full" />
				</nav>
			</div>
		</Wrapper>
	)
}

function DesktopDropdown({ item }: { item: LinkList & { _key: string } }) {
	return (
		<HoverDetails
			name="header"
			className={cn('group/dd relative [&::details-content]:overflow-visible')}
			closeAfterNavigate
		>
			<summary className="flex list-none items-center gap-1 rounded-full px-3.5 py-2 text-[0.8rem] font-extrabold tracking-[0.06em] uppercase transition-colors hover:bg-navy/6 [&::-webkit-details-marker]:hidden">
				{stegaClean(item.link?.label) || 'Menu'}
				<VscChevronDown className="transition-transform group-open/dd:rotate-180" aria-hidden />
			</summary>
			<div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
				<ul className="min-w-60 rounded-2xl bg-white p-2 shadow-[0_18px_40px_-16px_rgb(7_26_51/0.45)] ring-1 ring-navy/8">
					{item.links?.map((link, i) => (
						<li key={i}>
							<SanityLink
								link={link as SanityLinkType}
								className="hover:bg-mist block rounded-xl px-4 py-3 font-bold text-navy"
							/>
						</li>
					))}
				</ul>
			</div>
		</HoverDetails>
	)
}
