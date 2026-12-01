import { groq } from 'next-sanity'
import { MENU_KEYS, MENUS } from '.'
import type { Menu, MenuCategory, MenuKey, MenuPhoto } from './types'

/**
 * The menus as the website shows them: Sanity (Studio → Menu → Fried / Fresh Market) once the
 * menu has been synced there (scripts/menu/sync-to-sanity.ts), the built-in menu until then.
 */

const PHOTO = `{ 'url': asset->url, 'w': asset->metadata.dimensions.width, 'h': asset->metadata.dimensions.height, 'lqip': asset->metadata.lqip, alt }`

// @sanity-typegen-ignore
const MENU_QUERY = groq`{
	'synced': count(*[_type == 'menu.category' && string::startsWith(_id, 'menu-cat-')]) > 0,
	'categories': *[_type == 'menu.category' && menu in ['fried', 'fresh'] && defined(slug.current)]|order(sortOrder asc){
		menu,
		'id': slug.current,
		title,
		blurb,
		ebt,
		fryFee,
		footnote,
		'flavors': flavors[]{ group, 'names': coalesce(names, []) },
		'coverPhoto': image${PHOTO},
		'items': *[_type == 'menu.item' && category._ref == ^._id]|order(sortOrder asc, title asc){
			'id': _id,
			'name': title,
			description,
			'sizes': options,
			badge,
			'photo': image${PHOTO}
		}
	}
}`

type Row = Omit<MenuCategory, 'coverPhoto' | 'items'> & {
	menu: MenuKey
	coverPhoto?: MenuPhoto | null
	items: (Omit<MenuCategory['items'][number], 'photo'> & { photo?: MenuPhoto | null })[]
}

const clean = <T extends object>(o: T) =>
	Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined)) as T

export async function getMenus(): Promise<Record<MenuKey, Menu>> {
	'use cache'
	try {
		const { sanityFetch } = await import('@/sanity/lib/live')
		const { data } = await sanityFetch({ query: MENU_QUERY, perspective: 'published', stega: false })
		const { synced, categories } = data as { synced: boolean; categories: Row[] }
		if (!synced) return MENUS

		const out = { ...MENUS }
		for (const key of MENU_KEYS) {
			const list = categories
				.filter((c) => c.menu === key && c.items?.length)
				.map(({ menu: _menu, coverPhoto, items, ...c }) => ({
					...clean(c),
					...(coverPhoto?.url && { coverPhoto }),
					items: items.map(({ photo, ...i }) => ({ ...clean(i), ...(photo?.url && { photo }) })),
				}))
			if (list.length) out[key] = { ...MENUS[key], categories: list }
		}
		return out
	} catch (error) {
		console.warn('[menu] Sanity fetch failed, using the built-in menu', error)
		return MENUS
	}
}

export async function getMenu(key: MenuKey) {
	return (await getMenus())[key]
}
