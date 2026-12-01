import { BRAND } from '@/lib/brand'
import type { Menu } from '@/content/menu'

/** schema.org Menu for search engines. */
export default function MenuSchema({ menu, path }: { menu: Menu; path: string }) {
	const data = {
		'@context': 'https://schema.org',
		'@type': 'Menu',
		name: `${BRAND.name} ${menu.title}`,
		url: `${BRAND.baseUrl}${path}`,
		hasMenuSection: menu.categories.map((c) => ({
			'@type': 'MenuSection',
			name: c.title,
			hasMenuItem: c.items.map((i) => ({
				'@type': 'MenuItem',
				name: i.name,
				...(i.description && { description: i.description }),
				...(i.photo?.url
					? { image: `${i.photo.url}?w=960&fm=jpg` }
					: i.image && { image: `${BRAND.baseUrl}/images/menu/${i.image}-960.webp` }),
			})),
		})),
	}
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
		/>
	)
}
