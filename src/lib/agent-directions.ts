import { groq } from 'next-sanity'
import { DEFAULT_PAGES } from '@/content/pages'
import { BRAND } from '@/content/site'
import { ROUTES } from '@/lib/env'
import { addressLine, getLocations, locationPath } from '@/lib/locations'
import { client } from '@/sanity/lib/client'
import { sanityEnabled } from '@/sanity/env'
import type { AGENT_DIRECTIONS_QUERY_RESULT } from '@/sanity/types'

export async function getAgentDirections() {
	const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')

	const empty = { site: null, home: null, pages: [], posts: [] } as unknown as AGENT_DIRECTIONS_QUERY_RESULT
	const { site, home, pages, posts } = !sanityEnabled ? empty : await client
		.fetch<AGENT_DIRECTIONS_QUERY_RESULT>(AGENT_DIRECTIONS_QUERY, { blogDir: ROUTES.blog })
		.catch(() => empty)
	const locations = await getLocations()

	const title = site?.title || BRAND.name
	const mdUrl = (slug: string) => `${baseUrl}/${slug}.md`

	const lines = [
		`# ${title}`,
		'',
		`> ${home?.description || BRAND.description}`,
		'',
		'## Key facts',
		'',
		`- Founded: ${BRAND.foundingYear}, Detroit, Michigan`,
		`- What we are: a fish & chicken market and kitchen. Buy fresh fish, seafood and chicken raw, or have it seasoned and fried to order ("${BRAND.tagline}").`,
		"- Known for: World's Famous Lemon Pepper Chicken, fried whiting, perch and catfish, wings, jumbo shrimp, zesty fries, mac & cheese, okra.",
		`- Stores: ${locations.length} in Metro Detroit and Grand Rapids, MI`,
		`- Order online: ${baseUrl}/order (choose a store, then order from that store's online menu)`,
		`- Phone: ${BRAND.phone} · Email: ${BRAND.email}`,
		'',
		'## Main pages',
		'',
		...Object.entries(DEFAULT_PAGES).map(
			([slug, p]) => `- [${p.title}](${baseUrl}/${slug === 'index' ? '' : slug}): ${p.metadata.description}`,
		),
		'',
		'## Locations',
		'',
		...locations.map(
			(l) =>
				`- [${l.name}${l.storeNumber ? ` (#${l.storeNumber})` : ''}](${baseUrl}${locationPath(l)})${addressLine(l) ? `: ${addressLine(l)}` : l.city ? `: ${l.city}, MI` : ''}${l.phone ? ` · ${l.phone}` : ''}`,
		),
		'',
		'Markdown versions of the pages below are available by appending `.md` to their URL, or via content negotiation with an `Accept: text/markdown` header.',
		...(pages.length
			? [
					'',
					'## Pages',
					'',
					...pages.map(
						(p) =>
							`- [${p.title}](${mdUrl(p.slug ?? '')})${p.description ? ': ' + p.description : ''}`,
					),
				]
			: []),
		...(posts.length
			? [
					'',
					'## Blog Posts',
					'',
					...posts.map(
						(p) =>
							`- [${p.title}](${mdUrl(String(p.slug))})${p.description ? ': ' + p.description : ''}`,
					),
				]
			: []),
		'',
	]

	return lines.join('\n')
}

const AGENT_DIRECTIONS_QUERY = groq`{
	'site': *[_type == 'site'][0]{
		title
	},
	'home': *[_type == 'page' && metadata.slug.current == 'index'][0]{
		'description': metadata.description
	},
	'pages': *[_type == 'page'
		&& defined(metadata.slug.current)
		&& metadata.noIndex != true
		&& metadata.slug.current != '404'
		&& length(markdown.code) > 0
	] | order(metadata.slug.current != 'index', metadata.slug.current asc) {
		'title': select(
			metadata.slug.current == 'index' => coalesce(metadata.title, 'Home'),
			coalesce(metadata.title, metadata.slug.current)
		),
		'slug': metadata.slug.current,
		'description': metadata.description,
	},
	'posts': *[_type == 'blog.post'
		&& defined(metadata.slug.current)
		&& metadata.noIndex != true
		&& length(markdown.code) > 0
	] | order(publishDate desc) {
		'title': coalesce(title, metadata.title),
		'slug': $blogDir + '/' + metadata.slug.current,
		'description': metadata.description,
	}
}`
