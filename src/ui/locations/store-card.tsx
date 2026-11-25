import Link from 'next/link'
import { PiArrowUpRightBold, PiNavigationArrowFill, PiPhoneFill, PiStorefrontFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import {
	addressLine,
	directionsHref,
	locationPath,
	orderHref,
	orderLabel,
	telHref,
	type StoreLocation,
} from '@/lib/location-utils'

/** Server-safe store card (used for the no-JS / prerendered list and inside the finder). */
export default function StoreCard({
	store,
	mode = 'browse',
	distance,
	badge,
	onOrder,
	saved,
	className,
}: {
	store: StoreLocation
	mode?: 'order' | 'browse'
	distance?: number | null
	badge?: React.ReactNode
	onOrder?: () => void
	saved?: boolean
	className?: string
}) {
	const comingSoon = store.status === 'coming-soon'
	const address = addressLine(store)

	return (
		<article
			className={cn(
				'card shine group relative flex h-full flex-col gap-4 p-5 transition-[translate,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:shadow-2xl',
				saved && 'ring-4 ring-gold',
				className,
			)}
		>
			<header className="flex items-start gap-3">
				<span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand text-white">
					<PiStorefrontFill className="size-5" aria-hidden />
				</span>
				<div className="min-w-0 flex-1">
					<h3 className="font-display text-xl leading-tight uppercase">
						<Link href={locationPath(store)} className="text-ink no-underline after:absolute after:inset-0 hover:text-brand">
							{store.crossStreets || store.name.replace(/^Captain Jay'?s\s*/i, '')}
						</Link>
					</h3>
					<p className="text-sm text-ink/65">
						{[store.city, store.storeNumber && `Store #${store.storeNumber}`].filter(Boolean).join(' · ')}
					</p>
				</div>
				{typeof distance === 'number' && (
					<span className="technical shrink-0 rounded-full bg-cream px-2.5 py-1 text-[0.7rem] text-navy">
						{distance < 10 ? distance.toFixed(1) : Math.round(distance)} mi
					</span>
				)}
			</header>

			{(address || badge || saved) && (
				<div className="space-y-2 text-sm">
					{address && <p>{address}</p>}
					<div className="flex flex-wrap gap-2">
						{saved && <span className="technical rounded-full bg-gold px-2.5 py-1 text-[0.65rem] text-navy">Your store</span>}
						{badge}
					</div>
				</div>
			)}

			<div className="relative z-1 mt-auto flex flex-wrap gap-2 pt-1">
				{comingSoon ? (
					<span className="action-outline pointer-events-none flex-1 opacity-70">Coming soon</span>
				) : (
					<a
						href={orderHref(store)}
						onClick={onOrder}
						className={cn(mode === 'order' ? 'action-red' : 'action', 'flex-1 px-4 py-3')}
						data-track="order_click"
						data-store={store.storeNumber ?? undefined}
					>
						{orderLabel(store)} <PiArrowUpRightBold aria-hidden />
					</a>
				)}
				{store.phone && (
					<a href={telHref(store.phone)} className="ghost size-11 p-0" aria-label={`Call ${store.name}`}>
						<PiPhoneFill aria-hidden />
					</a>
				)}
				<a
					href={directionsHref(store)}
					target="_blank"
					rel="noopener"
					className="ghost size-11 p-0"
					aria-label={`Directions to ${store.name}`}
				>
					<PiNavigationArrowFill aria-hidden />
				</a>
			</div>
		</article>
	)
}
