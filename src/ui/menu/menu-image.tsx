import { MENU_IMAGES } from '@/content/menu'
import { cn } from '@/lib/utils'

/** Locally hosted, pre-optimized menu photo with an inline blur placeholder. */
export default function MenuImage({
	slug,
	alt,
	sizes = '(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw',
	priority,
	className,
}: {
	slug?: string
	alt: string
	sizes?: string
	priority?: boolean
	className?: string
}) {
	const meta = slug ? MENU_IMAGES[slug] : undefined

	if (!slug || !meta) {
		return (
			<div className={cn('cj-menu-noimg grid place-items-center', className)} aria-hidden>
				<span className="font-display text-blue/30 text-3xl uppercase">Captain Jay’s</span>
			</div>
		)
	}

	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src={`/images/menu/${slug}-480.webp`}
			srcSet={`/images/menu/${slug}-480.webp 480w, /images/menu/${slug}-960.webp 960w`}
			sizes={sizes}
			width={meta.w}
			height={meta.h}
			alt={alt}
			loading={priority ? 'eager' : 'lazy'}
			fetchPriority={priority ? 'high' : undefined}
			decoding="async"
			draggable={false}
			style={{ backgroundImage: `url(${meta.blur})` }}
			className={cn('cj-menu-img bg-cover bg-center', className)}
		/>
	)
}
