import { stegaClean } from 'next-sanity'
import { orderUrl } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import { getSite } from '@/sanity/lib/queries'
import type { Cta } from '@/sanity/types'
import CTAList from '@/ui/cta-list'
import MenuCard, { type MenuItemCard } from '@/ui/menu-card'
import ScrollRowButtons from '@/ui/scroll-row-buttons'

const TONES = {
	blue: 'bg-blue text-white on-dark',
	cream: 'bg-transparent text-navy', // cream page + nautical backdrop
	white: 'bg-transparent text-navy',
} as const

export default async function ({
	heading,
	text,
	items = [],
	ctas,
	limit = 8,
	tone = 'blue',
	_key,
	...props
}: {
	heading?: string
	text?: string
	items?: MenuItemCard[]
	ctas?: Cta[]
	limit?: number
	tone?: keyof typeof TONES
	_key?: string
	_type?: string
}) {
	const site = await getSite({ perspective: 'published', stega: false })
	const list = (items ?? []).filter(Boolean).slice(0, Number(stegaClean(limit)) || 8)
	if (!list.length) return null

	return (
		<Module
			_key={_key}
			className={cn('overflow-hidden', TONES[stegaClean(tone)] ?? TONES.blue)}
			{...props}
		>
			<div className="section space-y-10">
				<header className="flex flex-wrap items-end justify-between gap-6">
					<div className="space-y-3">
						{heading && <h2 className="h1">{heading}</h2>}
						{text && <p className="lede">{text}</p>}
					</div>
					<div className="flex flex-wrap items-center gap-3">
						<CTAList ctas={ctas} className="gap-3" />
						<ScrollRowButtons target={`menu-showcase-${_key}`} label="Scroll best sellers" className="max-md:hidden" />
					</div>
				</header>

				<ul
					id={`menu-showcase-${_key}`}
					className="carousel no-scrollbar max-md:full-bleed max-md:scroll-px-4 gap-4 pb-2 max-md:px-4 md:gap-5 md:[grid-auto-columns:calc((100%-3*1.25rem)/4)]"
				>
					{list.map((item) => (
						<li key={item._id} className="snap-start">
							<MenuCard
								item={item}
								orderHref={orderUrl(site)}
								className="shadow-[0_18px_40px_-24px_rgb(7_26_51/0.55)]"
							/>
						</li>
					))}
				</ul>
			</div>
		</Module>
	)
}
