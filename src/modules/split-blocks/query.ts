import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const SPLIT_BLOCKS_QUERY = groq`
	_type == 'split-blocks' => {
		blocks[]{
			...,
			image{ ..., asset-> },
			ctas[]{ ..., link{ ${LINK_QUERY} } }
		}
	}
`
