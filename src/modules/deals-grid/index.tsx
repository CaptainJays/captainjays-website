import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { PiArrowRightBold, PiCrownSimpleFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import FoodArt from '@/ui/brand/food-art'
import { SectionHeader } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import { CopyCode, Countdown, DealWindow } from '@/ui/deals/countdown'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Tilt from '@/ui/motion/tilt'

export type DealCardData = {
	_id: string
	title?: string | null
	badge?: string | null
	price?: string | null
	description?: string | null
	theme?: string | null
	promoCode?: string | null
	startDate?: string | null
	endDate?: string | null
	terms?: string | null
	image?: any
	cta?: { link?: any; theme?: string | null } | null
	locations?: { name?: string | null; slug?: string | null }[] | null
}

const CARD_TONE: Record<string, string> = {
	blue: 'bg-brand text-white',
	gold: 'bg-gold text-navy',
	navy: 'bg-navy-800 text-white ring-1 ring-white/10',
	red: 'bg-flame text-white',
	white: 'bg-white text-ink',
}

export default function ({
	eyebrow,
	title,
	intro,
	ctas,
	layout,
	theme,
	resolvedDeals,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	ctas?: any[] | null
	layout?: string | null
	theme?: string | null
	resolvedDeals?: DealCardData[] | null
} & Record<string, any>) {
	const deals = (resolvedDeals ?? []).filter(Boolean)
	const carousel = stegaClean(layout) !== 'grid'

	return (
		<Module className={cn(themeClass(theme, 'navy'), 'overflow-hidden')} {...props}>
			<div className="section space-y-12">
				<SectionHeader as={props.isFirst ? 'h1' : 'h2'} eyebrow={eyebrow} title={title} intro={intro} />

				{deals.length ? (
					<ul
						className={cn(
							carousel
								? 'no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 md:-mx-8 md:px-8 *:w-[min(22rem,85vw)] *:shrink-0 *:snap-start'
								: 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
						)}
					>
						{deals.map((deal, i) => (
							<DealWindow key={deal._id} start={deal.startDate} end={deal.endDate}>
								<li data-reveal style={{ '--i': i % 4 }}>
									<DealCard deal={deal} />
								</li>
							</DealWindow>
						))}
					</ul>
				) : (
					<RewardsCard />
				)}

				{!!ctas?.length && (
					<div data-reveal>
						<CTAList ctas={ctas} className="justify-center gap-3" />
					</div>
				)}
			</div>
		</Module>
	)
}

export function DealCard({ deal }: { deal: DealCardData }) {
	const tone = CARD_TONE[stegaClean(deal.theme) ?? 'blue'] ?? CARD_TONE.blue
	return (
		<Tilt max={7} as="article" className={cn(tone, 'group relative flex h-full flex-col overflow-hidden rounded-(--radius-card) shadow-pop')}>
			<div className="relative grid aspect-[16/11] place-items-center overflow-hidden">
				<div aria-hidden className="texture-dots absolute inset-0 opacity-25" />
				{deal.image?.asset ? (
					<Img
						image={deal.image}
						width={640}
						alt={stegaClean(deal.image.alt) || stegaClean(deal.title) || ''}
						className="tilt-pop size-full object-cover transition-transform duration-700 group-hover:scale-105"
					/>
				) : (
					<FoodArt kind="combo" className="tilt-pop w-1/2" />
				)}
				{deal.badge && (
					<p className="technical absolute top-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs text-navy shadow">{stegaClean(deal.badge)}</p>
				)}
				{deal.price && (
					<p className="tilt-pop absolute -right-1 -bottom-1 grid size-28 rotate-[-10deg] place-items-center rounded-full bg-flame text-center font-display text-3xl leading-none text-white shadow-xl ring-4 ring-white transition-transform duration-500 ease-(--ease-spring) group-hover:rotate-0">
						<span className="px-2">{stegaClean(deal.price)}</span>
					</p>
				)}
			</div>
			<div className="flex flex-1 flex-col gap-3 p-6">
				<Countdown end={deal.endDate} />
				<h3 className="h4">{stegaClean(deal.title)}</h3>
				{deal.description && <p className="opacity-85">{stegaClean(deal.description)}</p>}
				{deal.promoCode && <CopyCode code={stegaClean(deal.promoCode)} />}
				{!!deal.locations?.length && (
					<p className="text-xs opacity-70">At {deal.locations.map((l) => stegaClean(l.name)).join(', ')}</p>
				)}
				<div className="mt-auto pt-2">
					{deal.cta?.link ? (
						<SanityLink link={deal.cta.link as SanityLinkType} className={stegaClean(deal.cta.theme) || 'action-gold'} />
					) : (
						<Link href="/order" className="action-gold">
							Order now <PiArrowRightBold />
						</Link>
					)}
				</div>
				{deal.terms && <p className="text-[0.7rem] leading-snug opacity-60">{stegaClean(deal.terms)}</p>}
			</div>
		</Tilt>
	)
}

/** Shown when there are no deals in Sanity yet. */
function RewardsCard() {
	return (
		<div data-reveal="zoom" className="relative mx-auto grid max-w-4xl items-center gap-8 overflow-hidden rounded-(--radius-card) bg-gold p-8 text-navy shadow-pop md:grid-cols-[1fr_auto] md:p-12">
			<div aria-hidden className="texture-dots absolute inset-0 opacity-30" />
			<div className="relative space-y-4">
				<p className="technical inline-flex items-center gap-2 text-sm">
					<PiCrownSimpleFill /> Captain Jay&apos;s Rewards
				</p>
				<h3 className="h2">Exclusive deals live in the app</h3>
				<p className="max-w-lg text-lg">
					Earn points on every order and unlock members-only offers. Order online from your store to get started.
				</p>
				<div className="flex flex-wrap gap-3">
					<Link href="/order" className="action">
						Order &amp; earn <PiArrowRightBold />
					</Link>
					<Link href="/deals" className="action-outline">
						All deals
					</Link>
				</div>
			</div>
			<div className="relative mx-auto w-40 md:w-52">
				<FoodArt kind="wings" className="w-full animate-float" />
			</div>
		</div>
	)
}
