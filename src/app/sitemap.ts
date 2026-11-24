import type { MetadataRoute } from 'next'
import { groq } from 'next-sanity'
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
			'menus': [
				{ 'url': $baseUrl + '/menu/fried', 'priority': 0.9, 'lastModified': *[_type in ['menu.category', 'menu.item']]|order(_updatedAt desc)[0]._updatedAt },
				{ 'url': $baseUrl + '/menu/fresh', 'priority': 0.9, 'lastModified': *[_type in ['menu.category', 'menu.item']]|order(_updatedAt desc)[0]._updatedAt }
			],
			'categories': *[_type == 'menu.category' && defined(slug.current)]{
				'url': $baseUrl + '/menu/' + menu + '/' + slug.current,
				'lastModified': _updatedAt,
				'priority': 0.7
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

	return Object.values(data).flat()
}
