export type MenuKey = 'fried' | 'fresh'

export type MenuImage = { w: number; h: number; blur: string }

/** A photo uploaded in Sanity (Studio-edited menus) */
export type MenuPhoto = { url: string; w?: number; h?: number; lqip?: string; alt?: string }

export type MenuItem = {
	id: string
	name: string
	description?: string
	/** size / piece-count choices, e.g. ['Small', 'Large'] */
	sizes?: string[]
	badge?: 'new' | 'best-seller' | 'spicy'
	/** file slug under /images/menu (`<slug>-480.webp`, `<slug>-960.webp`) */
	image?: string
	/** Sanity photo; wins over `image` */
	photo?: MenuPhoto
}

export type MenuCategory = {
	id: string
	title: string
	blurb?: string
	/** photo slug for the category tile; defaults to the first item's photo */
	cover?: string
	/** Sanity tile photo; wins over `cover` */
	coverPhoto?: MenuPhoto
	/** lifestyle photo base path for landing cards, e.g. /images/menu/cover-shrimp (has -800/-1400.webp) */
	photo?: string
	/** raw items here can be paid with EBT (Fresh Market) */
	ebt?: boolean
	/** frying-fee disclaimer for raw items fried on request, e.g. '$1.00 frying fee per item, by request' */
	fryFee?: string
	/** small print under the category, e.g. the catfish swai note */
	footnote?: string
	/** sauce / seasoning choices, grouped the way the menu board groups them */
	flavors?: { group: string; names: string[] }[]
	items: MenuItem[]
}

export type Menu = {
	key: MenuKey
	title: string
	short: string
	tagline: string
	description: string
	categories: MenuCategory[]
}
