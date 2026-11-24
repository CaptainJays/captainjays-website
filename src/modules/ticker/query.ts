import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const TICKER_QUERY = groq`
	_type == 'ticker' => {
		items[]{
			...,
			link{ ${LINK_QUERY} }
		}
	}
`
