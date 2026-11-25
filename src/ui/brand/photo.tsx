import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { stegaClean } from 'next-sanity'
import NextImage from 'next/image'
import { PHOTO_FALLBACK, PHOTOS, type PhotoKey } from '@/content/photos'
import { cn } from '@/lib/utils'
import Img from '@/ui/img'

const EXT = ['jpg', 'webp', 'png', 'avif'] as const
const cache = new Map<string, string | null>()

/** Public URL of a built-in photo, or null if the file isn't in /public yet. */
export function photoSrc(key: PhotoKey): string | null {
	if (cache.has(key)) return cache.get(key)!
	let found: string | null = null
	for (const ext of EXT) {
		const rel = `/images/food/${key}.${ext}`
		try {
			if (existsSync(join(process.cwd(), 'public', rel))) {
				found = rel
				break
			}
		} catch {}
	}
	cache.set(key, found)
	return found
}

/**
 * Full-bleed photo that covers its (relatively positioned) parent.
 * Priority: Sanity image → built-in photo → warm, dark "studio" backdrop.
 */
export default function Photo({
	name,
	image,
	alt,
	sizes = '(min-width: 1024px) 50vw, 100vw',
	eager,
	className,
	imgClassName,
}: {
	name: PhotoKey
	image?: any
	alt?: string | null
	sizes?: string
	eager?: boolean
	className?: string
	imgClassName?: string
}) {
	const label = stegaClean(alt) || stegaClean(image?.alt) || PHOTOS[name].alt
	let src: string | null = null
	if (!image?.asset) {
		let key: PhotoKey | undefined = name
		for (let hops = 0; key && !src && hops < 4; hops++) {
			src = photoSrc(key)
			key = PHOTO_FALLBACK[key]
		}
	}

	return (
		<div className={cn('photo absolute inset-0 overflow-hidden', className)}>
			{image?.asset ? (
				<Img
					image={image}
					width={1600}
					alt={label}
					sizes={sizes}
					loading={eager ? 'eager' : 'lazy'}
					className={cn('size-full object-cover', imgClassName)}
				/>
			) : src ? (
				<NextImage
					src={src}
					alt={label}
					fill
					sizes={sizes}
					quality={75}
					{...(eager ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})}
					className={cn('object-cover', imgClassName)}
				/>
			) : (
				<div role="img" aria-label={label} className={cn('photo-fallback size-full', imgClassName)} />
			)}
		</div>
	)
}
