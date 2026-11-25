import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_PROMO_SLIDER_QUERY = groq`
	_type == 'home.promo-slider' => {
		slides[]{
			...,
			image{ ..., asset-> },
			ctas[]{ ..., link{ ${LINK_QUERY} } }
		}
	}
`
