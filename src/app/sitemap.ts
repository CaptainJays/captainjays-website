import type { MetadataRoute } from 'next'
import { groq } from 'next-sanity'
import { DEFAULT_PAGES } from '@/content/pages'
import { ROUTES } from '@/lib/env'
import { getLocations, locationPath } from '@/lib/locations'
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
			}
		}`,
		params: {
			baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
			blogDir: ROUTES.blog,
		},
		perspective: 'published',
	})) as {
		pages: MetadataRoute.Sitemap
		posts: MetadataRoute.Sitemap
	} | null

	const base = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')
	const cmsPages = data?.pages ?? []
	const known = new Set(cmsPages.map((p) => p.url))
	const builtIn: MetadataRoute.Sitemap = Object.keys(DEFAULT_PAGES)
		.map((slug) => ({
			url: base + (slug === 'index' ? '' : `/${slug}`),
			changeFrequency: 'weekly' as const,
			priority: slug === 'index' ? 1 : ['order', 'locations', 'menu'].includes(slug) ? 0.9 : 0.6,
		}))
		.filter((p) => !known.has(p.url))

	const locations = (await getLocations()).map((l) => ({
		url: base + locationPath(l),
		changeFrequency: 'weekly' as const,
		priority: 0.8,
	}))

	return [...cmsPages, ...builtIn, ...locations, ...(data?.posts ?? [])]
}
