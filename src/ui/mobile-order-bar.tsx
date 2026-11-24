'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PiBowlFoodFill, PiMapPinFill, PiTagFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { useSavedStore } from './locations/saved-store'

const ITEMS = [
	{ href: '/menu', label: 'Menu', icon: PiBowlFoodFill },
	{ href: '/deals', label: 'Deals', icon: PiTagFill },
	{ href: '/locations', label: 'Stores', icon: PiMapPinFill },
]

/** Thumb-friendly bottom bar on phones: Menu · Deals · Stores · big Order button. */
export default function MobileOrderBar() {
	const pathname = usePathname()
	const store = useSavedStore()
	if (pathname?.startsWith('/admin')) return null

	return (
		<nav
			aria-label="Quick actions"
			className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-navy/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md md:hidden"
		>
			<ul className="mx-auto flex max-w-lg items-center gap-1 px-2 py-2">
				{ITEMS.map(({ href, label, icon: Icon }) => (
					<li key={href} className="flex-1">
						<Link
							href={href}
							className={cn(
								'flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[0.7rem] font-bold no-underline',
								pathname === href ? 'text-gold' : 'text-white/80',
							)}
						>
							<Icon className="size-5" aria-hidden />
							{label}
						</Link>
					</li>
				))}
				<li className="flex-[1.6]">
					<Link
						href={store?.orderUrl || '/order'}
						className="action-red w-full px-3 py-3 text-sm shadow-none"
						data-track="order_click"
					>
						Order now
					</Link>
				</li>
			</ul>
		</nav>
	)
}
