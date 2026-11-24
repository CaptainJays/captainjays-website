import Link from 'next/link'
import { PiMapPinBold, PiMopedBold, PiShoppingBagOpenBold } from 'react-icons/pi'
import { orderUrl } from '@/lib/brand'
import { getSite } from '@/sanity/lib/queries'

export default async function OrderPills() {
	const site = await getSite({ perspective: 'published', stega: false })
	const href = orderUrl(site)

	return (
		<div className="bg-navy on-dark text-white">
			<div className="section flex flex-wrap items-center justify-center gap-3 py-5 md:justify-between md:py-6">
				<p className="h3 max-md:hidden">Hungry? We’re ready when you are.</p>
				<div className="flex w-full flex-wrap gap-3 md:w-auto">
					<a href={href} className="action grow md:grow-0">
						<PiShoppingBagOpenBold className="size-5" aria-hidden />
						Order pickup
					</a>
					<a
						href={href}
						className="action-outline grow border-white/60 md:grow-0"
					>
						<PiMopedBold className="size-5" aria-hidden />
						Order delivery
					</a>
					<Link
						href="/locations"
						className="action-base grow text-white underline-offset-4 hover:underline md:grow-0"
					>
						<PiMapPinBold className="size-5" aria-hidden />
						Find a store
					</Link>
				</div>
			</div>
		</div>
	)
}
