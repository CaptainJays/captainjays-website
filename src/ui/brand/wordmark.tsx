import { cn } from '@/lib/utils'

/**
 * Typographic placeholder logo, used until a logo image is set in Sanity (Site → Logo).
 */
export default function Wordmark({
	className,
	tone = 'dark',
}: {
	className?: string
	tone?: 'dark' | 'light'
}) {
	return (
		<span
			className={cn(
				'inline-flex items-center gap-2.5 leading-none select-none',
				tone === 'light' ? 'text-white' : 'text-brand',
				className,
			)}
		>
			<AnchorBadge className="size-[2.6em] shrink-0" />
			<span className="flex flex-col">
				<span className="font-display text-[1.45em] tracking-wide uppercase">Captain Jay&apos;s</span>
				<span
					className={cn(
						'technical mt-0.5 text-[0.62em] tracking-[0.28em]',
						tone === 'light' ? 'text-gold' : 'text-flame',
					)}
				>
					Fish &amp; Chicken
				</span>
			</span>
		</span>
	)
}

export function AnchorBadge({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 64 64" className={className} aria-hidden>
			<circle cx="32" cy="32" r="31" fill="#1e22aa" />
			<circle cx="32" cy="32" r="26" fill="none" stroke="#ffc72c" strokeWidth="2" strokeDasharray="3 3" />
			<g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
				<circle cx="32" cy="17" r="4.5" />
				<path d="M32 21.5V50M22 29h20M16 38c2 8 8 12 16 12s14-4 16-12" />
			</g>
			<path d="M12 38l5-3 3 5M52 38l-5-3-3 5" fill="none" stroke="#ffc72c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	)
}
