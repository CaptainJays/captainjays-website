import type { MetadataRoute } from 'next'
import { dev, ROUTES } from '@/lib/env'

export default function robots(): MetadataRoute.Robots {
	if (dev) {
		return { rules: { userAgent: '*', disallow: '/' } }
	}

	const disallow = [`/${ROUTES.studio}/`, '/api/', '/order/']

	return {
		rules: [
			{ userAgent: '*', allow: '/', disallow },
			// Welcome AI search & answer engines so they can cite store info and the menu
			...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'].map(
				(userAgent) => ({ userAgent, allow: '/', disallow }),
			),
		],
		sitemap: `${process.env.NEXT_PUBLIC_BASE_URL}/sitemap.xml`,
	}
}
