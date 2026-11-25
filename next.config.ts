import type { NextConfig } from 'next'
import { groq } from 'next-sanity'
import { sanity } from 'next-sanity/live/cache-life'
import { ROUTES } from './src/lib/env'
import { client } from './src/sanity/lib/client'
import { sanityEnabled } from './src/sanity/env'

const nextConfig: NextConfig = {
	// Self-contained server build for Docker / Coolify (see Dockerfile)
	output: 'standalone',

	reactCompiler: true,

	// Keep builds light on small servers (one static-generation worker)
	experimental: { cpus: 1, memoryBasedWorkersCount: true },

	cacheComponents: true,
	cacheLife: { default: sanity },

	images: {
		qualities: [60, 75, 90],
		formats: ['image/avif', 'image/webp'],
		localPatterns: [{ pathname: '/api/og' }, { pathname: '/images/**' }, { pathname: '/brand/**' }],
		remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
	},

	async rewrites() {
		return [
			{ source: '/:slug.md', destination: '/api/md/:slug' },
			{ source: '/:path*/:slug.md', destination: '/api/md/:path*/:slug' },
		]
	},

	async redirects() {
		const sanityRedirects = !sanityEnabled ? [] : await client.fetch(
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
		).catch((e: Error) => {
			console.warn('[redirects] Sanity unavailable, skipping CMS redirects:', e.message)
			return []
		})

		return [
			{ source: '/index', destination: '/', permanent: true },
			// Old WordPress URLs from captainjays.net
			...LEGACY_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
			...sanityRedirects,
		]
	},
}

const LEGACY_REDIRECTS: [string, string][] = [
	['/captain-jays-fish-chicken-fried-menu', '/menu'],
	['/fresh-market-menu', '/menu#fresh-market'],
	['/captain-jays-fish-chicken-story', '/about'],
	['/our-story', '/about'],
	['/talk-to-us', '/feedback'],
	['/talk-to-us-2', '/feedback'],
	['/contact', '/feedback'],
	['/join-our-team', '/careers'],
	['/jobs', '/careers'],
	['/mobile', '/'],
	['/lm', '/'],
	['/location', '/locations'],
	['/stores', '/locations'],
	['/specials', '/deals'],
]

export default nextConfig
