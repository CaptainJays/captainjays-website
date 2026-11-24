import { groq } from 'next-sanity'
import type { MenuKey } from '@/lib/brand'
import { sanityFetch, type DynamicFetchOptions } from '@/sanity/lib/live'
import { MENU_ITEM_FRAGMENT } from '@/sanity/lib/fragments'
import type { MenuItemCard } from '@/ui/menu-card'

export const MENUS: MenuKey[] = ['fried', 'fresh']

export const MENU_COPY: Record<MenuKey, { title: string; description: string; other: MenuKey }> = {
	fried: {
		title: 'Fried Menu',
		description:
			'Wing dings, whole wings, jumbo tenders, legs & thighs, catfish, perch, whiting and shrimp, fried fresh to order with sides and desserts. Order pickup or delivery from your nearest Captain Jay’s.',
		other: 'fresh',
	},
	fresh: {
		title: 'Fresh Market Menu',
		description:
			'Fresh fish, shrimp and chicken by the piece. Buy it raw to cook at home, or let us fry it for you (You Buy, We Fry®). EBT accepted on eligible fresh items at participating Fresh Market stores.',
		other: 'fried',
	},
}

export type MenuCategory = {
	_id: string
	title: string
	slug: string
	blurb?: string | null
	image?: any
	items: MenuItemCard[]
}

// @sanity-typegen-ignore
const MENU_QUERY = groq`
	*[_type == 'menu.category' && menu == $menu && defined(slug.current)]|order(sortOrder asc, title asc){
		_id,
		title,
		'slug': slug.current,
		blurb,
		image{ ..., asset-> },
		'items': *[_type == 'menu.item' && references(^._id)]|order(sortOrder asc, title asc){ ${MENU_ITEM_FRAGMENT} }
	}
`

export async function getMenu({
	menu,
	perspective,
	stega,
}: { menu: MenuKey } & DynamicFetchOptions) {
	'use cache'
	const { data } = await sanityFetch({
		query: MENU_QUERY,
		params: { menu },
		perspective,
		stega,
	})
	return (data ?? []) as MenuCategory[]
}

export const isMenu = (value: string): value is MenuKey =>
	(MENUS as string[]).includes(value)
