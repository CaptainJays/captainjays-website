import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { PiArrowRightBold, PiCrownSimpleFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import Photo from '@/ui/brand/photo'
import { SectionHeader } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import { CopyCode, Countdown, DealWindow } from '@/ui/deals/countdown'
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
		<Module className={cn(themeClass(theme, 'navy'), 'section-rise relative isolate overflow-hidden')} {...props}>
			<p aria-hidden className="ghost-word top-16 text-gold">Hot deals · Hot deals ·</p>
			<div aria-hidden className="glow-orb -top-40 -left-40" />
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
		<Tilt max={7} as="article" className={cn(tone, 'group photo-hover shine relative flex h-full flex-col overflow-hidden rounded-(--radius-card) shadow-pop')}>
			<div className="relative grid aspect-[16/11] place-items-center overflow-hidden">
				<Photo name="deals" image={deal.image} alt={stegaClean(deal.title)} sizes="(min-width: 1024px) 33vw, 100vw" />
				{deal.badge && (
					<p className="technical absolute top-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs text-navy shadow">{stegaClean(deal.badge)}</p>
				)}
				{deal.price && (
					<p className="tilt-pop absolute right-4 bottom-4 grid size-24 place-items-center rounded-full bg-gold text-center font-display text-3xl leading-none text-navy shadow-xl">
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
		<div className="shine relative isolate mx-auto grid max-w-6xl overflow-hidden rounded-(--radius-card) bg-navy-800 text-white ring-1 ring-white/10 md:grid-cols-2">
			<div data-reveal="mask" className="photo-hover relative aspect-square">
				<Photo name="deals" alt="Our best seller: 8 pcs leg and thighs, only $8.99" sizes="(min-width: 768px) 50vw, 100vw" />
			</div>
			<div className="relative space-y-5 p-8 md:p-12 md:self-center">
				<p data-reveal className="eyebrow text-gold">
					<PiCrownSimpleFill className="-ml-1" /> Our best seller
				</p>
				<h3 data-reveal style={{ '--i': 1 }} className="h1">
					8 pc leg &amp; thigh
					<span className="mt-2 block text-gold">only $8.99</span>
				</h3>
				<p data-reveal style={{ '--i': 2 }} className="max-w-lg text-lg text-white/75">
					Golden, crispy and fried fresh to order. Join Captain Jay&apos;s Rewards in the app to earn points on every order and unlock members-only offers.
				</p>
				<p data-reveal style={{ '--i': 2 }} className="text-xs text-white/50">
					Price and availability may vary by store.
				</p>
				<div data-reveal style={{ '--i': 3 }} className="flex flex-wrap gap-3">
					<Link href="/order" className="action-gold">
						Order &amp; earn <PiArrowRightBold />
					</Link>
					<Link href="/deals" className="action-outline">
						All deals
					</Link>
				</div>
			</div>
		</div>
	)
}
