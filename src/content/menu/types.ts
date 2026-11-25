export type MenuKey = 'fried' | 'fresh'

export type MenuImage = { w: number; h: number; blur: string }

export type MenuItem = {
	id: string
	name: string
	description?: string
	/** size / piece-count choices, e.g. ['Small', 'Large'] */
	sizes?: string[]
	badge?: 'new' | 'best-seller' | 'spicy'
	/** file slug under /images/menu (`<slug>-480.webp`, `<slug>-960.webp`) */
	image?: string
}

export type MenuCategory = {
	id: string
	title: string
	blurb?: string
	/** photo slug for the category tile; defaults to the first item's photo */
	cover?: string
	/** lifestyle photo base path for landing cards, e.g. /images/menu/cover-shrimp (has -800/-1400.webp) */
	photo?: string
	/** raw items here can be paid with EBT (Fresh Market) */
	ebt?: boolean
	items: MenuItem[]
}
