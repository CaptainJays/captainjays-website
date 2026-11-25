import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_BENTO_QUERY = groq`
	_type == 'home.bento' => {
		cards[]{
			...,
			image{ ..., asset-> },
			link{ ${LINK_QUERY} }
		}
	}
`
