import type { MetadataRoute } from 'next'
import { groq } from 'next-sanity'
import { MENU_KEYS } from '@/content/menu'
import { getMenus } from '@/content/menu/source'
import { ROUTES } from '@/lib/env'
import { sanityFetchMetadata } from '@/sanity/lib/live'

export default async function (): Promise<MetadataRoute.Sitemap> {
	const data = (await sanityFetchMetadata({
		query: groq`{
			'pages': *[
				_type == 'page'
				&& defined(metadata.slug.current)
				&& !(metadata.slug.current in ['404'])
				&& metadata.noIndex != true
			]|order(metadata.slug.current != 'index', metadata.slug.current){
				'url': $baseUrl + select(
					metadata.slug.current == 'index' => '',
					'/' + metadata.slug.current
				),
				'lastModified': _updatedAt,
				'priority': select(
					metadata.slug.current == 'index' => 1,
					0.5
				)
			},
			'posts': *[
				_type == 'blog.post'
				&& defined(metadata.slug.current)
				&& metadata.noIndex != true
			]|order(publishDate desc){
				'url': $baseUrl + '/' + $blogDir + '/' + metadata.slug.current,
				'lastModified': coalesce(publishDate, _updatedAt),
				'priority': 0.4
			},
			'locationsIndex': [{ 'url': $baseUrl + '/locations', 'priority': 0.9 }],
			'locations': *[_type == 'location' && defined(slug.current)]{
				'url': $baseUrl + '/locations/' + slug.current,
				'lastModified': _updatedAt,
				'priority': 0.8
			}
		}`,
		params: {
			baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
			blogDir: ROUTES.blog,
		},
		perspective: 'published',
	})) as Record<string, MetadataRoute.Sitemap>

	// menus come from Sanity once synced, else the built-in menu (src/content/menu/source.ts)
	const base = process.env.NEXT_PUBLIC_BASE_URL
	const MENUS = await getMenus()
	const menus: MetadataRoute.Sitemap = MENU_KEYS.flatMap((key) => [
		{ url: `${base}/menu/${key}`, priority: 0.9 },
		// the Fresh Market menu has no category pages
		...(key === 'fresh' ? [] : MENUS[key].categories).map((c) => ({ url: `${base}/menu/${key}/${c.id}`, priority: 0.7 })),
	])

	return [...Object.values(data ?? {}).flat(), ...menus]
}
