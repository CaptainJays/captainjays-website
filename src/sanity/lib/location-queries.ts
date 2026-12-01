import { groq } from 'next-sanity'

// @sanity-typegen-ignore
export const LOCATION_SUMMARY_FRAGMENT = groq`
	_id,
	title,
	'slug': slug.current,
	address,
	city,
	state,
	zip,
	phone,
	geo,
	formats,
	ebt,
	orderUrl,
	orderProvider,
	acceptingOnlineOrders,
	hours,
	storeNumber
`
