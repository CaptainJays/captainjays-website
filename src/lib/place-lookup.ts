/**
 * Turns a Michigan ZIP code or town name into a map point, so a search with no store in that
 * exact ZIP/town can list the nearest stores instead of "No stores found".
 * Data: GeoNames postal codes (CC BY 4.0, geonames.org), built from US.txt (state MI only)
 * into mi-places.json. Loaded on demand so it never weighs on the first page load.
 */
export type Place = { lat: number; lng: number; label: string }

type Data = { zips: Record<string, [number, number]>; places: Record<string, [number, number]> }
let data: Promise<Data> | null = null

const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase())

export async function lookupPlace(query: string): Promise<Place | null> {
	const q = query
		.trim()
		.toLowerCase()
		.replace(/,?\s*(mi|michigan)\.?$/, '')
		.replace(/\s+/g, ' ')
	if (!q) return null

	data ??= import('./mi-places.json').then((m) => m.default as unknown as Data)
	const { zips, places } = await data

	const zip = q.match(/^\d{5}$/)?.[0]
	if (zip) {
		const p = zips[zip]
		return p ? { lat: p[0], lng: p[1], label: zip } : null
	}

	const p = places[q] ?? places[q.replace(/\bst\.? /, 'saint ')] ?? places[q.replace(/\bsaint /, 'st ')]
	return p ? { lat: p[0], lng: p[1], label: title(q) } : null
}
