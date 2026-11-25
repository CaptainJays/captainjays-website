/**
 * Built-in photography. Files live in /public/images/food/<key>.(jpg|webp).
 * Real Captain Jay's photos (captainjays.net, the Retail Store, owner uploads)
 * take priority; the few slots with no real photo (hero spread, fresh fish
 * case, fryer, crew, family) are photorealistic AI shots from `prompt`.
 * Until a file exists, <Photo> renders a dark, warm-lit backdrop instead.
 */
export const PHOTOS = {
	banner: {
		alt: 'Captain Jay’s fried chicken, fish, wings, sides and drinks spread on a table',
		prompt: 'Supplied by Captain Jay’s (wide brand banner).',
	},
	hero: {
		alt: 'Lemon pepper fried chicken, fried whiting, jumbo shrimp and crinkle fries on butcher paper',
		prompt:
			'Editorial food photography, overhead three-quarter angle, a generous tray of crispy golden fried chicken dusted with lemon pepper seasoning next to fried whiting fillets, fresh lemon wedges, crinkle fries, dark slate background, warm rim light, shallow depth of field, steam, 85mm, ultra realistic',
	},
	chicken: {
		alt: 'Crispy lemon pepper fried chicken',
		prompt:
			'Close-up food photography of crispy fried chicken pieces dusted with lemon pepper seasoning, lemon zest flecks, on parchment paper in a black basket, dark moody background, warm side light, ultra realistic, appetizing',
	},
	fish: {
		alt: 'Captain Jay’s catfish dinner with fries, coleslaw and a drink',
		prompt:
			'Food photography of golden cornmeal fried whiting fish fillets stacked on butcher paper with lemon wedges and hot sauce, white bread slice, dark wood table, warm light, ultra realistic',
	},
	wings: {
		alt: 'Close-up of Captain Jay’s crispy golden fried wings',
		prompt:
			'Food photography of crispy fried chicken wings tossed in lemon pepper and Cajun seasoning in a paper-lined basket, dark background, warm dramatic light, ultra realistic',
	},
	shrimp: {
		alt: 'Captain Jay’s 10 piece jumbo shrimp dinner',
		prompt:
			'Food photography of jumbo butterfly fried shrimp, golden breading, with cocktail sauce and lemon in a basket, dark background, warm light, shallow depth of field, ultra realistic',
	},
	sides: {
		alt: 'Seasoned fries, mac and cheese and fried okra',
		prompt:
			'Food photography of seasoned crinkle fries, creamy baked mac and cheese and fried okra in small paper boats, dark slate background, warm light, ultra realistic',
	},
	'fresh-market': {
		alt: 'Fresh fish and seafood on ice in the market case',
		prompt:
			'Photography of a fresh seafood market case, whole fish, fillets and shrimp on crushed ice with lemons, bright clean light, shallow depth of field, ultra realistic',
	},
	combo: {
		alt: 'Captain Jay’s three piece chicken combo with fries, coleslaw and a drink',
		prompt:
			'Food photography of a fish and chicken combo dinner in a takeout box, fried chicken, fried fish, fries, coleslaw, lemon, dark background, warm light, ultra realistic',
	},
	seasoning: {
		alt: 'Lemon pepper seasoning being sprinkled on fried chicken',
		prompt:
			'Action food photography, lemon pepper seasoning being sprinkled from above onto hot fried chicken, particles in the air, backlit, dark background, ultra realistic, high speed shot',
	},
	fryer: {
		alt: 'Fish frying in hot oil',
		prompt:
			'Food photography of battered fish fillets frying in bubbling golden oil in a commercial fryer basket, warm light, steam, ultra realistic, close up',
	},
	store: {
		alt: 'Inside a Captain Jay’s store: the order counter and menu boards',
		prompt:
			'Photography of a clean modern neighborhood fish and chicken takeout restaurant counter at dusk, warm interior lighting, menu boards glowing, no text, no logos, ultra realistic',
	},
	crew: {
		alt: 'Smiling Captain Jay’s crew handing over a takeout order',
		prompt:
			'Photography of a smiling young restaurant crew member in a navy blue cap and apron handing over a takeout bag at a fried chicken counter, warm light, candid, ultra realistic, no logos',
	},
	family: {
		alt: 'Family sharing a fish and chicken dinner',
		prompt:
			'Lifestyle photography of a family sharing a fried fish and chicken dinner at home from takeout boxes, laughing, warm evening light, candid, ultra realistic',
	},
	spread: {
		alt: 'Captain Jay’s family meal: fried chicken, fish, shrimp, fries and sides in a branded box',
		prompt: 'Real photo from captainjays.net.',
	},
	dining: {
		alt: 'The dining room of a Captain Jay’s store',
		prompt: 'Real photo from captainjays.net.',
	},
	minimart: {
		alt: 'Grocery and essentials aisles inside a Captain Jay’s market',
		prompt: 'Real photo from captainjays.net.',
	},
	'fresh-chicken': {
		alt: 'Fresh chicken wings, drumsticks, breasts and thighs',
		prompt: 'Real photo from captainjays.net.',
	},
	'product-lemon-pepper': {
		alt: 'Captain Jay’s Lemon Pepper Famous Seasoning bottle',
		prompt: 'Real product shot from the Captain Jay’s Retail Store.',
	},
	'product-cajun': {
		alt: 'Captain Jay’s Blazin’ Cajun Blend seasoning bottle',
		prompt: 'Real product shot from the Captain Jay’s Retail Store.',
	},
	'product-seafood': {
		alt: 'Captain Jay’s Shrimp Seasoning bottle',
		prompt: 'Real product shot from the Captain Jay’s Retail Store.',
	},
	'product-fry-mix': {
		alt: 'Captain Jay’s Original Fish Fry breading mix bag',
		prompt: 'Real product shot from the Captain Jay’s Retail Store.',
	},
	deals: {
		alt: 'Family-size fried chicken meal',
		prompt:
			'Food photography of a family-size fried chicken meal with sides and drinks spread on a table, overhead, dark background, warm light, ultra realistic',
	},
} as const satisfies Record<string, { alt: string; prompt: string }>

export type PhotoKey = keyof typeof PHOTOS

/** Stand-ins used until a dedicated photo exists for a key. */
export const PHOTO_FALLBACK: Partial<Record<PhotoKey, PhotoKey>> = {
	'fresh-market': 'fish',
	fryer: 'chicken',
	store: 'banner',
	crew: 'wings',
	family: 'banner',
	combo: 'banner',
	hero: 'banner',
	spread: 'combo',
	dining: 'store',
	minimart: 'store',
	'fresh-chicken': 'chicken',
	'product-lemon-pepper': 'seasoning',
	'product-cajun': 'seasoning',
	'product-seafood': 'seasoning',
	'product-fry-mix': 'seasoning',
}

const ALIASES: Record<string, PhotoKey> = {
	lemon: 'seasoning',
	drink: 'combo',
	dessert: 'combo',
	'fresh market': 'fresh-market',
	fresh: 'fresh-market',
	seafood: 'shrimp',
	whiting: 'fish',
	perch: 'fish',
	catfish: 'fish',
	fries: 'sides',
	okra: 'sides',
	mac: 'sides',
}

/** Best photo for a category/item name or icon key. */
export function guessPhoto(...hints: (string | null | undefined)[]): PhotoKey {
	for (const raw of hints) {
		const h = raw?.toLowerCase().trim()
		if (!h) continue
		if (h in PHOTOS) return h as PhotoKey
		for (const key of Object.keys(PHOTOS) as PhotoKey[]) if (h.includes(key)) return key
		for (const [k, v] of Object.entries(ALIASES)) if (h.includes(k)) return v
	}
	return 'combo'
}
