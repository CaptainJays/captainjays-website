'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useRef } from 'react'
import type { LocationSummary } from '@/lib/locations'

const pin = (active: boolean) =>
	L.divIcon({
		className: '',
		iconSize: [30, 38],
		iconAnchor: [15, 38],
		popupAnchor: [0, -34],
		html: `<svg width="30" height="38" viewBox="0 0 30 38" aria-hidden="true"><path d="M15 37C15 37 28 23.5 28 14A13 13 0 0 0 2 14c0 9.5 13 23 13 23Z" fill="${active ? '#fcc917' : '#0b2545'}" stroke="#fff" stroke-width="2"/><circle cx="15" cy="14" r="5" fill="${active ? '#0b2545' : '#fcc917'}"/></svg>`,
	})

const escape = (s?: string | null) =>
	(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export default function LocationsMap({
	locations,
	active,
	origin,
	onSelect,
}: {
	locations: LocationSummary[]
	active: string | null
	origin: { lat: number; lng: number } | null
	onSelect: (id: string) => void
}) {
	const el = useRef<HTMLDivElement>(null)
	const map = useRef<L.Map | null>(null)
	const markers = useRef(new Map<string, L.Marker>())

	useEffect(() => {
		if (!el.current || map.current) return
		map.current = L.map(el.current, {
			scrollWheelZoom: false,
			zoomControl: true,
		}).setView([42.39, -83.1], 10)
		L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution:
				'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
			maxZoom: 19,
			className: 'cj-tiles',
		}).addTo(map.current)
		return () => {
			map.current?.remove()
			map.current = null
		}
	}, [])

	// sync markers with the filtered list
	useEffect(() => {
		const m = map.current
		if (!m) return
		markers.current.forEach((marker) => marker.remove())
		markers.current.clear()

		const points: L.LatLngExpression[] = []
		for (const l of locations) {
			if (!l.geo?.lat || !l.geo?.lng) continue
			const marker = L.marker([l.geo.lat, l.geo.lng], {
				icon: pin(false),
				title: l.title,
				alt: l.title,
				// the store list beside the map is the keyboard/screen-reader equivalent
				keyboard: false,
			})
				.bindPopup(
					`<strong>${escape(l.title)}</strong><br>${escape(l.address)}, ${escape(l.city)}<br><a href="/locations/${escape(l.slug)}">Store details</a>`,
				)
				.on('click', () => onSelect(l._id))
				.addTo(m)
			markers.current.set(l._id, marker)
			points.push([l.geo.lat, l.geo.lng])
		}
		if (origin) points.push([origin.lat, origin.lng])
		// frame Metro Detroit by default; outliers (Grand Rapids) stay as pins off to the west
		const detroit = L.latLng(42.4, -83.1)
		const near = origin ? points : points.filter((p) => detroit.distanceTo(p) < 60_000)
		const frame = near.length ? near : points
		if (frame.length) m.fitBounds(L.latLngBounds(frame), { padding: [40, 40], maxZoom: 13 })
	}, [locations, origin, onSelect])

	useEffect(() => {
		markers.current.forEach((marker, id) => {
			marker.setIcon(pin(id === active))
			marker.setZIndexOffset(id === active ? 1000 : 0)
		})
	}, [active, locations])

	return (
		<div
			ref={el}
			className="size-full"
			role="region"
			aria-label="Map of Captain Jay's locations"
		/>
	)
}
