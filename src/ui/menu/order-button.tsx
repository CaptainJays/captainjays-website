import Link from 'next/link'
import { ORDER_HREF } from '@/content/menu'
import { cn } from '@/lib/utils'

/** Filled Honolulu-blue pill. Every order button opens the store picker. */
export default function OrderButton({
	label = 'Order now',
	variant = 'solid',
	size = 'md',
	className,
	ariaLabel,
}: {
	label?: string
	variant?: 'solid' | 'outline'
	size?: 'sm' | 'md' | 'lg'
	className?: string
	ariaLabel?: string
}) {
	return (
		<Link
			href={ORDER_HREF}
			// spoken name starts with the visible label (WCAG 2.5.3), e.g. "Order now: Catfish Fillet"
			aria-label={ariaLabel ? `${label}: ${ariaLabel.replace(/^Order\s+/i, '')}` : undefined}
			className={cn('mn-btn', variant === 'outline' ? 'mn-btn--outline' : 'mn-btn--solid', `mn-btn--${size}`, className)}
		>
			{label}
		</Link>
	)
}
