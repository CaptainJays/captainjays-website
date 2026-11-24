'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useSavedStore } from './saved-store'

/**
 * Global "Order now" button. Goes to /order (our store picker) until the visitor
 * picks a store, then straight to that store's ordering page.
 */
export default function OrderButton({
	className,
	label = 'Order now',
	showStore = false,
}: {
	className?: string
	label?: string
	showStore?: boolean
}) {
	const store = useSavedStore()
	return (
		<span className="inline-flex flex-col items-center gap-1">
			<Link
				href={store?.orderUrl || '/order'}
				className={cn('action-red', className)}
				data-track="order_click"
				data-store={store?.storeNumber ?? undefined}
			>
				{label}
			</Link>
			{showStore && store && (
				<Link href="/order" className="text-[0.7rem] font-semibold whitespace-nowrap opacity-70 hover:underline">
					{store.name.replace(/^Captain Jay'?s\s*/i, '')} · change
				</Link>
			)}
		</span>
	)
}
