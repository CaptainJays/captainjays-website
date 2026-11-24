import { groq } from 'next-sanity'
import { MENU_ITEM_FRAGMENT } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const MENU_SHOWCASE_QUERY = groq`
	_type == 'menu-showcase' => {
		'items': select(
			count(items) > 0 => items[]->{ ${MENU_ITEM_FRAGMENT} },
			*[_type == 'menu.item' && featured == true]|order(sortOrder asc)[0...16]{ ${MENU_ITEM_FRAGMENT} }
		)
	}
`
