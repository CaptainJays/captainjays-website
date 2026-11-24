import { groq } from 'next-sanity'
import { ImageResponse } from 'next/og'
import { getDefaultPage } from '@/content/pages'
import { BRAND } from '@/content/site'
import { ROUTES } from '@/lib/env'
import {
	getDynamicFetchOptions,
	sanityFetch,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { OG_QUERY_RESULT } from '@/sanity/types'

const { hostname } = new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://captainjays.net')
const blogDir = `${ROUTES.blog}/`

const OG_QUERY = groq`*[_type == $type && metadata.slug.current == $slug][0]{
	'title': coalesce(metadata.title, title),
}`

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url)
	const slug = searchParams.get('slug') ?? 'index'
	const invert = ['1', 'true'].includes(searchParams.get('invert')!)

	const type = slug.startsWith(blogDir) ? 'blog.post' : 'page'

	const { perspective } = await getDynamicFetchOptions({
		allowDevPreview: false,
	})

	const [page, site] = await Promise.all([
		getPage({
			type,
			slug: type === 'blog.post' ? slug.replace(blogDir, '') : slug,
			perspective,
		}),
		getSite({ perspective, stega: false }),
	])

	const override = searchParams.get('title')
	const rawTitle =
		override || page?.title || getDefaultPage(slug)?.metadata.title || site?.title || BRAND.name
	const [h1 = '', h2 = ''] = rawTitle.split(/\s+[|–—-]\s+/)
	const subtitle = h2 || BRAND.tagline
	const text = [...new Set([...h1, ...subtitle, ...hostname, ...BRAND.tagline, ..."CAPTAIN JAY'S FISH & CHICKEN ORDER NOW CJ"])].join('')

	return new ImageResponse(
		<div
			tw="flex h-full w-full flex-col justify-between px-20 py-16"
			style={{
				background: invert ? '#0a0c3f' : '#1e22aa',
				backgroundImage: 'radial-gradient(circle at 85% 40%, #4a4fe0 0%, transparent 55%)',
				color: '#fff',
			}}
		>
			<div tw="flex items-center">
				<div tw="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: '#ffc72c', color: '#0a0c3f', fontSize: 30, fontFamily: 'Anton' }}>
					CJ
				</div>
				<div tw="ml-5 flex flex-col">
					<span style={{ fontFamily: 'Anton', fontSize: 40, letterSpacing: 1 }}>CAPTAIN JAY&apos;S</span>
					<span style={{ fontSize: 20, letterSpacing: 6, color: '#ffc72c' }}>FISH &amp; CHICKEN</span>
				</div>
			</div>
			<div tw="flex flex-col">
				<h1 style={{ fontFamily: 'Anton', fontSize: h1.length > 40 ? 76 : 96, lineHeight: 0.95, textTransform: 'uppercase', margin: 0 }}>
					{h1}
				</h1>
				<p style={{ fontSize: 36, color: '#ffc72c', marginTop: 24 }}>{subtitle}</p>
			</div>
			<div tw="flex items-center justify-between" style={{ fontSize: 28 }}>
				<span>{hostname}</span>
				<span tw="rounded-full px-8 py-3" style={{ background: '#e4252b', fontWeight: 700 }}>
					ORDER NOW
				</span>
			</div>
		</div>,
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: 'Anton', data: await loadGoogleFont('Anton', text), weight: 400, style: 'normal' },
				{ name: 'DM Sans', data: await loadGoogleFont('DM+Sans:wght@700', text), weight: 700, style: 'normal' },
			],
		},
	)
}

async function getPage({
	type,
	slug,
	perspective,
}: {
	type: string
	slug: string
} & Pick<DynamicFetchOptions, 'perspective'>) {
	'use cache'
	const { data } = await sanityFetch({
		query: OG_QUERY,
		params: { type, slug },
		perspective,
		stega: false,
	})
	return data as OG_QUERY_RESULT
}

async function loadGoogleFont(font: string, text: string) {
	const url = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`
	const css = await (await fetch(url)).text()
	const regex = /src: url\((?<resource>.+)\) format\('(opentype|truetype)'\)/g
	const { resource } = regex.exec(css)?.groups ?? {}

	if (resource) {
		const response = await fetch(resource)
		if (response.status === 200) {
			return await response.arrayBuffer()
		}
	}

	throw new Error('Failed to load font data')
}
