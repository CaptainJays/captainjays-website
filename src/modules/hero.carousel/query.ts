import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HERO_CAROUSEL_QUERY = groq`
	_type == 'hero.carousel' => {
		'slides': slides[
			(!defined(startAt) || dateTime(startAt) <= dateTime(now()))
			&& (!defined(endAt) || dateTime(endAt) > dateTime(now()))
		]{
			...,
			ctas[]{
				...,
				link{ ${LINK_QUERY} }
			},
			image{ ..., asset-> },
			mobileImage{ ..., asset-> },
			'videoUrl': video.asset->url
		}
	}
`
