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
import { MENUS } from '@/content/menu'
import MenuDrawer, { type DrawerCategory } from '@/ui/menu/menu-drawer'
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

// small list for the header Menu drawer (keeps the full menu data out of the client bundle)
const DRAWER_FRIED: DrawerCategory[] = MENUS.fried.categories.map((c) => {
	const slug = c.cover ?? c.items.find((x) => x.image)?.image
	return { id: c.id, title: c.title, thumb: slug ? `/images/menu/${slug}-480.webp` : undefined }
})

const label = (item: any) => stegaClean(item?.label ?? item?.link?.label ?? '') || ''
const isMenuItem = (item: any) =>
	/^(our )?menus?$/i.test(label(item).trim()) || /^\/menu(\/|$)/.test(stegaClean(item?.internal?.slug ?? item?.external ?? '') || '')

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

	// Menu is built in (CFA-style drawer); a Sanity "Menu" entry takes its place in the order
	const menuAt = items.findIndex(isMenuItem)
	const menuLi = (
		<li key="cj-menu">
			<MenuDrawer fried={DRAWER_FRIED} />
		</li>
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
					<SanityLink link={primary} className="hp-btn hp-btn--primary hp-nav__order">
						Order
					</SanityLink>
				</>
			}
		>
			{menuAt < 0 && menuLi}
			{items.map((item, idx) =>
				idx === menuAt ? (
					menuLi
				) : item._type === 'link.list' ? (
					<li key={item._key}>
						<button type="button" className="hp-nav__link" aria-haspopup="true">
							{stegaClean((item as LinkList).link?.label) || 'Menu'}
							<ChevronIcon size={16} />
						</button>
						<ul className="hp-nav__menu">
							{(item as LinkList).links?.map((link, i) => (
								<li key={i}>
									<SanityLink link={link as SanityLinkType} />
								</li>
							))}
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
