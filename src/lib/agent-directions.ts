import { groq } from 'next-sanity'
import { ROUTES } from '@/lib/env'
import { client } from '@/sanity/lib/client'
import type { AGENT_DIRECTIONS_QUERY_RESULT } from '@/sanity/types'

export async function getAgentDirections() {
	const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')

	const { site, home, pages, posts, categories, locations } = await client.fetch<AGENT_DIRECTIONS_QUERY_RESULT>(
		AGENT_DIRECTIONS_QUERY,
		{ blogDir: ROUTES.blog },
	)

	const title = site?.title || (baseUrl && new URL(baseUrl).hostname) || 'Site'
	const mdUrl = (slug: string) => `${baseUrl}/${slug}.md`
	const htmlUrl = (slug: string) => `${baseUrl}/${slug === 'index' ? '' : slug}`
	const link = (p: { slug?: string | null; hasMarkdown?: boolean | null }) =>
		p.hasMarkdown ? mdUrl(p.slug ?? '') : htmlUrl(p.slug ?? '')
	const menuLabel = { fried: 'Fried Menu', fresh: 'Fresh Market Menu' } as Record<string, string>

	const lines = [
		`# ${title}`,
		...(home?.description ? ['', `> ${home.description}`] : []),
		'',
		'Captain Jay’s Fish & Chicken was founded in Detroit in 2003. Two formats share one brand: fried restaurants (wing dings, whole wings, jumbo tenders, legs & thighs, catfish, perch, whiting, tilapia, cod and shrimp, fried to order) and Fresh Markets, where customers buy fresh fish, shrimp and chicken by the piece and can have it fried for a small fee (“You Buy, We Fry®”). Fresh Markets accept EBT on eligible fresh, uncooked items. Prices vary by store; online ordering is at https://captainjays.orderexperience.net/locations.',
		'',
		'Some pages also have Markdown versions (append `.md` to the URL).',
		...(pages.length
			? [
					'',
					'## Pages',
					'',
					...pages.map(
						(p) =>
							`- [${p.title}](${link(p)})${p.description ? ': ' + p.description : ''}`,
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
							`- [${p.title}](${link({ slug: String(p.slug), hasMarkdown: p.hasMarkdown })})${p.description ? ': ' + p.description : ''}`,
					),
				]
			: []),
		...(categories.length
			? [
					'',
					'## Menus',
					'',
					`- [Fried Menu](${baseUrl}/menu/fried)`,
					`- [Fresh Market Menu](${baseUrl}/menu/fresh)`,
					...categories.filter((c) => c.menu !== 'fresh').map(
						(c) =>
							`- [${menuLabel[c.menu ?? ''] ?? 'Menu'}: ${c.title}](${baseUrl}/menu/${c.menu}/${c.slug})${c.blurb ? ': ' + c.blurb : ''}`,
					),
				]
			: []),
		...(locations.length
			? [
					'',
					`## Locations (${locations.length} stores)`,
					'',
					...locations.map(
						(l) =>
							`- [Captain Jay’s ${l.title}, ${l.city}](${baseUrl}/locations/${l.slug}): ${l.address}, ${l.city}, ${l.state} ${l.zip}${l.phone ? ` · ${l.phone}` : ''}${l.fresh ? ' · Fresh Market (You Buy, We Fry®)' : ''}${l.ebt ? ' · EBT accepted' : ''}`,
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
	] | order(metadata.slug.current != 'index', metadata.slug.current asc) {
		'title': select(
			metadata.slug.current == 'index' => coalesce(metadata.title, 'Home'),
			coalesce(metadata.title, metadata.slug.current)
		),
		'slug': metadata.slug.current,
		'description': metadata.description,
		'hasMarkdown': length(markdown.code) > 0,
	},
	'posts': *[_type == 'blog.post'
		&& defined(metadata.slug.current)
		&& metadata.noIndex != true
	] | order(publishDate desc) {
		'title': coalesce(title, metadata.title),
		'slug': $blogDir + '/' + metadata.slug.current,
		'description': metadata.description,
		'hasMarkdown': length(markdown.code) > 0,
	},
	'categories': *[_type == 'menu.category' && defined(slug.current)] | order(menu asc, sortOrder asc) {
		title,
		menu,
		blurb,
		'slug': slug.current,
	},
	'locations': *[_type == 'location' && defined(slug.current)] | order(city asc, title asc) {
		title,
		city,
		state,
		zip,
		address,
		phone,
		ebt,
		'slug': slug.current,
		'fresh': 'fresh-market' in formats,
	}
}`
