import Link from 'next/link'
import { PiNavigationArrowBold, PiPhoneBold } from 'react-icons/pi'
import {
	directionsUrl,
	isFreshMarket,
	type LocationSummary,
} from '@/lib/locations'
import { cn } from '@/lib/utils'

export default function LocationCard({
	location: l,
	status,
	distance,
	fallbackOrderUrl,
	active,
	headingLevel: H = 'h3',
	className,
	...props
}: {
	location: LocationSummary
	status?: { open: boolean; label: string } | null
	distance?: number | null
	fallbackOrderUrl: string
	active?: boolean
	headingLevel?: 'h2' | 'h3'
} & React.ComponentProps<'article'>) {
	const canOrder = l.acceptingOnlineOrders !== false
	const fresh = isFreshMarket(l)

	return (
		<article
			className={cn(
				'border-navy/12 flex flex-col gap-3 rounded-2xl border-2 bg-white p-5 text-navy transition-colors',
				active && 'border-blue',
				className,
			)}
			{...props}
		>
			<div className="flex items-start justify-between gap-3">
				<div>
					<H className="h3">
						<Link href={`/locations/${l.slug}`} className="hover:text-blue line-clamp-2">
							{l.title}
						</Link>
					</H>
					<p className="text-navy/75 text-sm">
						{l.address}, {l.city}, {l.state} {l.zip}
					</p>
				</div>
				{typeof distance === 'number' && (
					<p className="text-navy/75 shrink-0 text-sm font-semibold tabular-nums">
						{distance < 10 ? distance.toFixed(1) : Math.round(distance)} mi
					</p>
				)}
			</div>

			<ul className="flex flex-wrap gap-1.5 text-xs font-bold">
				{status && (
					<li
						className={cn(
							'rounded-full px-2.5 py-1',
							status.open ? 'bg-[#e3f4ea] text-[#145c33]' : 'bg-navy/8 text-navy/75',
						)}
					>
						{status.label}
					</li>
				)}
				<li className="bg-blue/10 text-blue-deep rounded-full px-2.5 py-1">
					{fresh ? 'Fresh Market' : 'Fried'}
				</li>
				{l.ebt && (
					<li className="bg-seafoam/35 text-seafoam-deep rounded-full px-2.5 py-1">
						EBT accepted
					</li>
				)}
			</ul>

			<div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
				{canOrder ? (
					<a href={l.orderUrl || fallbackOrderUrl} className="action min-h-10 px-4 py-2 text-xs">
						Order here
					</a>
				) : (
					<span className="text-navy/75 text-xs font-semibold">
						Online ordering unavailable — call or visit
					</span>
				)}
				<a
					href={directionsUrl(l)}
					className="ghost min-h-10 px-3 py-2 text-xs"
					target="_blank"
					rel="noopener"
				>
					<PiNavigationArrowBold aria-hidden />
					Directions
				</a>
				{l.phone && (
					<a href={`tel:${l.phone.replace(/[^\d+]/g, '')}`} className="ghost min-h-10 px-3 py-2 text-xs">
						<PiPhoneBold aria-hidden />
						Call
					</a>
				)}
				<Link
					href={`/locations/${l.slug}`}
					className="text-blue ml-auto text-xs font-extrabold tracking-[0.06em] uppercase hover:underline"
				>
					Store details
				</Link>
			</div>
		</article>
	)
}
