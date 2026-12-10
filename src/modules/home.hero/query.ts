import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_HERO_QUERY = groq`
	_type == 'home.hero' => {
		image{ ..., asset-> },
		mobileImage{ ..., asset-> },
		ctas[]{ ..., link{ ${LINK_QUERY} } },
		'video': video.asset->{ url, mimeType },
		'mux': muxVideo.asset->{ playbackId },
		graphics[]{ ..., image{ ..., asset-> }, 'video': video.asset->{ url, mimeType }, 'mux': muxVideo.asset->{ playbackId }, ctas[]{ ..., link{ ${LINK_QUERY} } } }
	}
`
