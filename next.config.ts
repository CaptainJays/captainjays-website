import type { NextConfig } from 'next'
import { groq } from 'next-sanity'
import { sanity } from 'next-sanity/live/cache-life'
import { ROUTES } from './src/lib/env'
import { client } from './src/sanity/lib/client'

const nextConfig: NextConfig = {
	// self-contained server for the Docker image (Coolify)
	output: 'standalone',

	reactCompiler: true,

	cacheComponents: true,
	cacheLife: { default: sanity },

	images: {
		loader: 'custom',
		loaderFile: './src/lib/image-loader.ts',
		localPatterns: [{ pathname: '/api/og' }],
		remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
	},

	async headers() {
		return [
			{
				// pre-optimized menu photos (scripts/menu/build.py)
				source: '/images/menu/:file*',
				headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
			},
		]
	},

	async rewrites() {
		return [
			{ source: '/:slug.md', destination: '/api/md/:slug' },
			{ source: '/:path*/:slug.md', destination: '/api/md/:path*/:slug' },
		]
	},

	async redirects() {
		const sanityRedirects = await client.fetch(
			groq`*[_type == 'redirect']{
				source,
				'destination': select(
					destination.type == 'internal' =>
						select(
							destination.internal->._type == 'blog.post' => $blogDir,
							''
						) + select(
							destination.internal->.metadata.slug.current == 'index' => '/',
							'/' + destination.internal->.metadata.slug.current
						),
					destination.external
				),
				'permanent': true
			}`,
			{ blogDir: `/${ROUTES.blog}/` },
		)
			// a Sanity hiccup must not fail the whole build
			.catch((err: unknown) => {
				console.warn('[next.config] Sanity redirects unavailable:', err instanceof Error ? err.message : err)
				return []
			})

		return [
			{ source: '/index', destination: '/', permanent: true },
			// legacy captainjays.net URLs
			{ source: '/captain-jays-fish-chicken-story', destination: '/about', permanent: true },
			{ source: '/talk-to-us', destination: '/contact', permanent: true },
			{ source: '/store-locator', destination: '/locations', permanent: true },
			{ source: '/captain-jays-fish-chicken-fried-menu', destination: '/menu/fried', permanent: true },
			{ source: '/fresh-market-menu', destination: '/menu/fresh', permanent: true },
			{ source: '/talk-to-us-2', destination: '/contact', permanent: true },
			{ source: '/join-our-team', destination: '/contact', permanent: true },
			{ source: '/app', destination: '/rewards', permanent: true },
			{ source: '/mobile', destination: '/rewards', permanent: true },
			{ source: '/login', destination: '/rewards', permanent: true },
			{ source: '/my-account', destination: '/rewards', permanent: true },
			{ source: '/lm', destination: '/', permanent: true },
			...sanityRedirects,
		]
	},
}

export default nextConfig
