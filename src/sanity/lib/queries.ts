import { groq } from 'next-sanity'
import { BREADCRUMBS_QUERY } from '@/modules/breadcrumbs/query'
import { CARD_LIST_QUERY } from '@/modules/card-list/query'
import { HERO_CAROUSEL_QUERY } from '@/modules/hero.carousel/query'
import { MENU_SHOWCASE_QUERY } from '@/modules/menu-showcase/query'
import { PROMO_CARDS_QUERY } from '@/modules/promo-cards/query'
import { STORE_FINDER_QUERY } from '@/modules/store-finder/query'
import { TICKER_QUERY } from '@/modules/ticker/query'
import { HOME_HERO_QUERY } from '@/modules/home.hero/query'
import { HOME_MENU_TABS_QUERY } from '@/modules/home.menu-tabs/query'
import { HOME_FEATURE_QUERY } from '@/modules/home.feature/query'
import { HOME_PROMO_SLIDER_QUERY } from '@/modules/home.promo-slider/query'
import { HOME_BUILDER_QUERY } from '@/modules/home.builder/query'
import { HOME_REWARDS_QUERY } from '@/modules/home.rewards/query'
import { HOME_BENTO_QUERY } from '@/modules/home.bento/query'
import { HERO_CENTERED_QUERY } from '@/modules/hero.centered/query'
import { SPLIT_BLOCKS_QUERY } from '@/modules/split-blocks/query'
import { BLOG_NEWSROOM_QUERY } from '@/modules/blog-newsroom/query'
import { FORM_MODULE_QUERY } from '@/modules/form-module/query'
import { IMAGE_GALLERY_QUERY } from '@/modules/image-gallery/query'
import { LOGO_LIST_QUERY } from '@/modules/logo-list/query'
import { PERSON_LIST_QUERY } from '@/modules/person-list/query'
import { PROSE_QUERY } from '@/modules/prose/query'
import { QUOTE_LIST_QUERY } from '@/modules/quote-list/query'
import { TABBED_CONTENT_QUERY } from '@/modules/tabbed-content/query'
import type { SITE_QUERY_RESULT } from '@/sanity/types'
import { LINK_QUERY } from './fragments'
import { sanityFetch, type DynamicFetchOptions } from './live'

/* fragments */

export { LINK_QUERY }

// @sanity-typegen-ignore
const NAVIGATION_QUERY = groq`
	...,
	items[]{
		${LINK_QUERY},
		defined(link) => { link{ ${LINK_QUERY} } },
		defined(links[]) => { links[]{ ${LINK_QUERY} } },
		_type == 'megamenu' => {
			defined(link) => { link{ ${LINK_QUERY} } },
			items[]{
				...,
				_type == 'link' => { ${LINK_QUERY} },
				_type == 'link.list' => {
					defined(link) => { link{ ${LINK_QUERY} } },
					links[]{ ${LINK_QUERY} }
				},
				_type == 'link.card' => {
					defined(link) => { link{ ${LINK_QUERY} } },
					image{
						...,
						asset->{
							...,
							metadata
						}
					}
				}
			}
		}
	}
`

// @sanity-typegen-ignore
const SIDEBAR_QUERY = groq`
	...,
	modules[]{
		...,
		_type == 'callout' => {
			ctas[]{
				...,
				link{ ${LINK_QUERY} }
			}
		}
	}
`

const SITE_QUERY = groq`*[_type == 'site'][0]{
	...,
	announcement->{
		...,
		ctas[]{
			...,
			link{ ${LINK_QUERY} }
		}
	},
	header->{ ${NAVIGATION_QUERY} },
	ctas[]{
		...,
		link{ ${LINK_QUERY} }
	},
	footer->{ ${NAVIGATION_QUERY} },
	bottom->{ ${NAVIGATION_QUERY} },
	social->{ ${NAVIGATION_QUERY} },
}`

export const GLOBAL_MODULE_EXCLUDE_QUERY = groq`
	select(
		defined(excludePaths) => count(excludePaths[string::startsWith($slug, @)]) == 0,
		true
	)
`

export const GLOBAL_MODULE_PATH_QUERY = groq`
	string::startsWith($slug, path)
	&& ${GLOBAL_MODULE_EXCLUDE_QUERY}
`

// @sanity-typegen-ignore
export const BLOG_POST_FRAGMENT_QUERY = groq`
	'readTime': length(string::split(pt::text(content), ' ')) / 200,
	categories[]->{
		title,
		slug
	},
	author->{
		name,
		title,
		enableSchema,
		'description': pt::text(content),
		image{
			...,
			asset->
		}
	}
`

// @sanity-typegen-ignore
export const MODULES_QUERY = groq`
	...,
	ctas[]{
		...,
		link{ ${LINK_QUERY} }
	},
	sidebar{ ${SIDEBAR_QUERY} },
	${FORM_MODULE_QUERY},
	${BREADCRUMBS_QUERY},
	${CARD_LIST_QUERY},
	${IMAGE_GALLERY_QUERY},
	${LOGO_LIST_QUERY},
	${PERSON_LIST_QUERY},
	${PROSE_QUERY},
	${QUOTE_LIST_QUERY},
	${TABBED_CONTENT_QUERY},
	${HERO_CAROUSEL_QUERY},
	${MENU_SHOWCASE_QUERY},
	${PROMO_CARDS_QUERY},
	${STORE_FINDER_QUERY},
	${TICKER_QUERY},
	${HOME_HERO_QUERY},
	${HOME_MENU_TABS_QUERY},
	${HOME_FEATURE_QUERY},
	${HOME_PROMO_SLIDER_QUERY},
	${HOME_BUILDER_QUERY},
	${HOME_REWARDS_QUERY},
	${HOME_BENTO_QUERY},
	${HERO_CENTERED_QUERY},
	${SPLIT_BLOCKS_QUERY},
	${BLOG_NEWSROOM_QUERY},
`

/* queries */

export async function getSite({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const { data } = await sanityFetch({ query: SITE_QUERY, perspective, stega })
	return data as SITE_QUERY_RESULT
}
