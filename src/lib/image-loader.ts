'use client'

import type { ImageLoaderProps } from 'next/image'

/** Resize Sanity images on Sanity's CDN instead of the Next.js image proxy. */
export default function sanityLoader({ src, width, quality }: ImageLoaderProps) {
	if (!src.startsWith('https://cdn.sanity.io/')) return src
	const url = new URL(src)
	url.searchParams.set('w', String(width))
	url.searchParams.delete('h') // keep aspect from the original crop
	url.searchParams.set('q', String(quality || 75))
	url.searchParams.set('auto', 'format')
	url.searchParams.set('fit', 'max')
	return url.toString()
}
