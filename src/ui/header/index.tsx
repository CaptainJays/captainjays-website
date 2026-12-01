import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { Cta, LinkList } from '@/sanity/types'
import { ChevronIcon, ExternalIcon, StorePinIcon } from '@/ui/home/icons'
import Logo from '@/ui/logo'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import NavShell from './nav-shell'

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

const isExternal = (link: any) => stegaClean(link?.type) === 'external' && /^https?:/.test(stegaClean(link?.external) ?? '')

async function CachedHeader({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const site = await getSite({ perspective, stega })
	const items = (site?.header?.items ?? []) as NavItem[]
	const ctas = (site?.ctas ?? []) as (Cta & { _key: string })[]
	// "Order" falls back to our own store picker; each store there links to its ordering page
	const primary = (ctas[0]?.link ?? {
		label: 'Order',
		type: 'external',
		external: '/locations',
	}) as SanityLinkType

	// Rewards is a built-in page, so it stays in the nav even before Sanity lists it
	const hasRewards = items.some(
		(item) => item._type !== 'link.list' && /rewards/i.test(stegaClean((item as any).label ?? '') || ''),
	)

	return (
		<NavShell
			logo={<Logo className="hp-nav__logo" perspective={perspective} stega={stega} />}
			trailing={
				<>
					<a className="hp-nav__store" href="/locations">
						<StorePinIcon />
						<span>Find a store</span>
					</a>
					{/* label + link come from Site → Call-to-actions in Studio */}
					<SanityLink link={primary} className="hp-btn hp-btn--primary hp-nav__order" />
				</>
			}
		>
			{items.map((item) =>
				item._type === 'link.list' ? (
					<li key={item._key}>
						<button type="button" className="hp-nav__link" aria-haspopup="true">
							{stegaClean((item as LinkList).link?.label) || 'Menu'}
							<ChevronIcon size={16} />
						</button>
						<ul className="hp-nav__menu">
							<li className="hp-nav__menu-glide" aria-hidden="true" role="presentation" />
							{(item as LinkList).links?.map((link, i) => {
								const description = stegaClean((link as { description?: string }).description)
								return (
									<li key={i}>
										<SanityLink link={link as SanityLinkType}>
											{description ? (
												<>
													<span className="hp-nav__menu-label">{stegaClean(link.label)}</span>
													<span className="hp-nav__menu-desc">{description}</span>
												</>
											) : undefined}
										</SanityLink>
									</li>
								)
							})}
						</ul>
					</li>
				) : (
					<li key={item._key}>
						<SanityLink
							link={item as SanityLinkType}
							className="hp-nav__link"
							{...(isExternal(item) && { target: '_blank', rel: 'noopener' })}
						>
							{stegaClean((item as any).label) || stegaClean((item as any).internal?.title)}
							{isExternal(item) && (
								<>
									<ExternalIcon />
									<span className="sr-only">(opens in new tab)</span>
								</>
							)}
						</SanityLink>
					</li>
				),
			)}
			{!hasRewards && (
				<li>
					<Link href="/rewards" className="hp-nav__link">
						Rewards
					</Link>
				</li>
			)}
		</NavShell>
	)
}
