import { groq } from 'next-sanity'
import { MENU_ITEM_FRAGMENT } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_MENU_TABS_QUERY = groq`
	_type == 'home.menu-tabs' => {
		tabs[]{
			_key,
			title,
			'items': items[]->{ ${MENU_ITEM_FRAGMENT} }
		},
		'orderUrl': *[_type == 'site'][0].orderUrl
	}
`
