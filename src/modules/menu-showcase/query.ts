import { groq } from 'next-sanity'

// @sanity-typegen-ignore
export const MENU_ITEM_FIELDS = groq`
	_id,
	name,
	description,
	price,
	badges,
	calories,
	image{ ..., asset->{ _id, url, metadata{ lqip, dimensions } } },
	'category': category->{ title, 'slug': slug.current, icon }
`

// @sanity-typegen-ignore
export const MENU_CATEGORY_FIELDS = groq`
	_id,
	title,
	'slug': slug.current,
	menu,
	description,
	icon,
	image{ ..., asset->{ _id, url, metadata{ lqip, dimensions } } }
`

// @sanity-typegen-ignore
export const MENU_SHOWCASE_QUERY = groq`
	_type == 'menu-showcase' => {
		'resolvedItems': select(
			source == 'manual' => items[]->{ ${MENU_ITEM_FIELDS} },
			source == 'category' => *[_type == 'menu.item' && category._ref == ^.category._ref]|order(order asc, name asc)[0...12]{ ${MENU_ITEM_FIELDS} },
			source == 'featured' => *[_type == 'menu.item' && featured == true]|order(order asc, name asc)[0...12]{ ${MENU_ITEM_FIELDS} },
			[]
		),
		'resolvedCategories': select(
			source == 'full' => *[_type == 'menu.category']|order(order asc, title asc){
				${MENU_CATEGORY_FIELDS},
				'items': *[_type == 'menu.item' && category._ref == ^._id]|order(order asc, name asc){ ${MENU_ITEM_FIELDS} }
			},
			*[_type == 'menu.category']|order(order asc, title asc){ ${MENU_CATEGORY_FIELDS} }
		)
	}
`
