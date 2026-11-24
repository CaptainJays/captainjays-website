import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const PROMO_CARDS_QUERY = groq`
	_type == 'promo-cards' => {
		cards[]{
			...,
			image{ ..., asset-> },
			cta{ ..., link{ ${LINK_QUERY} } }
		}
	}
`
