import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import Img from '@/ui/img'

export type MenuItemCard = {
	_id: string
	title?: string | null
	description?: string | null
	options?: string[] | null
	badge?: string | null
	image?: any
	category?: { title?: string | null; slug?: string | null; menu?: string | null } | null
}

const BADGES: Record<string, { label: string; className: string }> = {
	new: { label: 'New', className: 'bg-red text-white' },
	'best-seller': { label: 'Best seller', className: 'bg-gold text-navy' },
	spicy: { label: 'Spicy', className: 'bg-red text-white' },
	limited: { label: 'Limited time', className: 'bg-navy text-white' },
}

export default function MenuCard({
	item,
	orderHref,
	headingLevel: H = 'h3',
	priority,
	className,
}: {
	item: MenuItemCard
	orderHref: string
	headingLevel?: 'h2' | 'h3' | 'h4'
	priority?: boolean
	className?: string
}) {
	const badge = BADGES[stegaClean(item.badge) ?? '']

	return (
		<article
			className={cn(
				'group/card relative flex h-full flex-col overflow-hidden rounded-2xl bg-white',
				className,
			)}
		>
			<div className="bg-mist relative aspect-[5/4] overflow-hidden">
				{item.image?.asset ? (
					<Img
						image={item.image}
						width={640}
						sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 80vw"
						alt={stegaClean(item.image?.alt) || stegaClean(item.title) || ''}
						loading={priority ? 'eager' : 'lazy'}
						className="size-full object-cover transition-[scale] duration-700 group-hover/card:scale-105"
					/>
				) : (
					<div className="text-navy/25 grid size-full place-items-center">
						<span className="h3">Captain Jay’s</span>
					</div>
				)}
				{badge && (
					<span
						className={cn(
							'absolute top-3 left-3 rounded-full px-2.5 py-1 text-[0.7rem] font-extrabold tracking-[0.1em] uppercase',
							badge.className,
						)}
					>
						{badge.label}
					</span>
				)}
			</div>

			<div className="flex grow flex-col gap-2 p-5">
				<H className="h3 text-navy">{item.title}</H>
				{item.description && (
					<p className="text-navy/75 line-clamp-3 text-sm leading-relaxed">
						{item.description}
					</p>
				)}
				{!!item.options?.length && (
					<ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Options">
						{item.options.map((option) => (
							<li
								key={option}
								className="border-navy/15 text-navy/80 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
							>
								{option}
							</li>
						))}
					</ul>
				)}
				<div className="mt-auto flex items-center justify-between gap-3 pt-3">
					<span className="text-navy/70 text-xs">Prices vary by location</span>
					<a
						href={orderHref}
						className="text-blue-deep after:absolute after:inset-0 text-sm font-extrabold tracking-[0.06em] uppercase hover:underline"
						aria-label={`Order ${stegaClean(item.title)}`}
					>
						Order
					</a>
				</div>
			</div>
		</article>
	)
}
