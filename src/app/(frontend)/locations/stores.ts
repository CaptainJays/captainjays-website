import type { LocationSummary } from '@/lib/locations'

/**
 * Built-in store list used when Sanity is not configured or has no location
 * documents yet. Store numbers, cross streets and cities come from the
 * Captain Jay's careers app. Street addresses, phones, hours, map pins and
 * per-store order links are left empty on purpose: add them to the Sanity
 * `location` documents (or here) once the owner confirms them, rather than
 * guessing.
 */
const STORES: [
	storeNumber: string,
	crossStreets: string,
	city: string,
	slug: string,
][] = [
	['101', 'Greenfield & Joy Rd', 'Detroit', 'detroit-greenfield-joy-rd'],
	['102', 'Gratiot & Harper', 'Detroit', 'detroit-gratiot-harper'],
	[
		'104',
		'W. Warren & Southfield Fwy',
		'Detroit',
		'detroit-w-warren-southfield-fwy',
	],
	['105', 'Warren & Conners', 'Detroit', 'detroit-warren-conners'],
	['106', '7 Mile & Van Dyke', 'Detroit', 'detroit-7-mile-van-dyke'],
	['107', 'Gratiot & 7 Mile', 'Detroit', 'detroit-gratiot-7-mile'],
	['108', 'Harper & Chalmers', 'Detroit', 'detroit-harper-chalmers'],
	['109', 'Franklin Rd', 'Grand Rapids', 'grand-rapids-franklin-rd'],
	['110', 'Greenfield & Fenkell', 'Detroit', 'detroit-greenfield-fenkell'],
	['111', 'Livernois & 6 Mile', 'Detroit', 'detroit-livernois-6-mile'],
	['112', '6 Mile & Meyers', 'Detroit', 'detroit-6-mile-meyers'],
	['113', '6 Mile & Grand River', 'Detroit', 'detroit-6-mile-grand-river'],
	[
		'114',
		'8 Mile & Southfield Fwy',
		'Detroit',
		'detroit-8-mile-southfield-fwy',
	],
	[
		'115',
		'Middle Belt & Cherry Hill',
		'Inkster',
		'inkster-middle-belt-cherry-hill',
	],
	['116', 'Telegraph & 5 Mile', 'Redford', 'redford-telegraph-5-mile'],
	['117', 'Joseph Campau', 'Hamtramck', 'hamtramck-joseph-campau'],
	['118', 'Evergreen & 10 Mile', 'Southfield', 'southfield-evergreen-10-mile'],
	['119', '7 Mile & Lodge Fwy', 'Detroit', 'detroit-7-mile-lodge-fwy'],
	['120', 'Warren & St. Antoine', 'Detroit', 'detroit-warren-st-antoine'],
	[
		'124',
		'Southfield Rd & 12 Mile',
		'Southfield',
		'southfield-southfield-rd-12-mile',
	],
	['126', '9 Mile & Coolidge', 'Oak Park', 'oak-park-9-mile-coolidge'],
	['127', '9 Mile & Kelly', 'Warren', 'warren-9-mile-kelly'],
	['128', 'Van Dyke & 14 Mile', 'Warren', 'warren-van-dyke-14-mile'],
	['129', 'Schoenherr & 10 Mile', 'Warren', 'warren-schoenherr-10-mile'],
	['130', 'Telegraph & Goddard', 'Taylor', 'taylor-telegraph-goddard'],
	['131', 'Wayne & Cherry Hill', 'Westland', 'westland-wayne-cherry-hill'],
	['132', 'Hall Rd', 'Clinton Twp', 'clinton-twp-hall-rd'],
	['133', 'Gratiot & 13 Mile', 'Roseville', 'roseville-gratiot-13-mile'],
	['134', 'Fort & Eureka', 'Southgate', 'southgate-fort-eureka'],
	['135', 'Telegraph & M-59', 'Pontiac', 'pontiac-telegraph-m-59'],
	['136', 'Telegraph & Joy Rd', 'Detroit', 'detroit-telegraph-joy-rd'],
	[
		'137',
		'Dix & Southfield Fwy',
		'Lincoln Park',
		'lincoln-park-dix-southfield-fwy',
	],
]

export const FALLBACK_LOCATIONS: LocationSummary[] = STORES.map(
	([storeNumber, crossStreets, city, slug]) => ({
		_id: `fallback-${storeNumber}`,
		title: crossStreets,
		slug,
		storeNumber,
		crossStreets,
		address: null,
		city,
		state: 'MI',
		zip: null,
		phone: null,
		geo: null,
		formats: null,
		ebt: null,
		orderUrl: null,
		acceptingOnlineOrders: null,
		hours: null,
		region: city === 'Grand Rapids' ? 'Grand Rapids' : 'Metro Detroit',
	}),
)
