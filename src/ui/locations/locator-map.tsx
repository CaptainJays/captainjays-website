'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useRef } from 'react'
import { addressLine, type LocationSummary } from '@/lib/locations'

const escape = (s?: string | null) =>
	(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** Round numbered pin: Honolulu blue, gold + bigger when selected */
const pin = (label: string, active: boolean) =>
	L.divIcon({
		className: '',
		iconSize: active ? [48, 58] : [36, 44],
		iconAnchor: active ? [24, 58] : [18, 44],
		popupAnchor: [0, active ? -52 : -40],
		html: `<div class="cj-pin${active ? ' is-active' : ''}"><span>${escape(label)}</span></div>`,
	})

export default function LocatorMap({
	locations,
	active,
	origin,
	onSelect,
	orderLabel,
	fallbackOrderUrl,
}: {
	locations: LocationSummary[]
	active: string | null
	origin: { lat: number; lng: number } | null
	onSelect: (id: string) => void
	orderLabel: string
	fallbackOrderUrl: string
}) {
	const el = useRef<HTMLDivElement>(null)
	const map = useRef<L.Map | null>(null)
	const markers = useRef(new Map<string, { marker: L.Marker; label: string }>())
	const me = useRef<L.CircleMarker | null>(null)
	const select = useRef(onSelect)
	select.current = onSelect

	useEffect(() => {
		if (!el.current || map.current) return
		map.current = L.map(el.current, {
			zoomControl: false,
			scrollWheelZoom: true,
		}).setView([42.42, -83.12], 10)
		L.control.zoom({ position: 'bottomright' }).addTo(map.current)
		L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution:
				'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
			maxZoom: 19,
		}).addTo(map.current)
		return () => {
			map.current?.remove()
			map.current = null
		}
	}, [])

	// markers follow the filtered list
	useEffect(() => {
		const m = map.current
		if (!m) return
		markers.current.forEach(({ marker }) => marker.remove())
		markers.current.clear()

		const points: L.LatLngExpression[] = []
		for (const l of locations) {
			if (!l.geo?.lat || !l.geo?.lng) continue
			const label = l.storeNumber ?? '•'
			const order = l.orderUrl || fallbackOrderUrl
			const marker = L.marker([l.geo.lat, l.geo.lng], {
				icon: pin(label, false),
				title: l.title,
				alt: l.title,
				keyboard: false, // the list is the keyboard/screen-reader equivalent
				riseOnHover: true,
			})
				.bindPopup(
					`<div class="cj-pop"><strong>${escape(l.title)}</strong><span>${escape(addressLine(l))}</span><a class="cj-pop-order" href="${escape(order)}">${escape(orderLabel)}</a><a href="/locations/${escape(l.slug)}">Store info</a></div>`,
					{ closeButton: false },
				)
				.on('click', () => select.current(l._id))
				.addTo(m)
			markers.current.set(l._id, { marker, label })
			points.push([l.geo.lat, l.geo.lng])
		}

		me.current?.remove()
		me.current = null
		if (origin) {
			me.current = L.circleMarker([origin.lat, origin.lng], {
				radius: 9,
				color: '#fff',
				weight: 3,
				fillColor: '#0076b6',
				fillOpacity: 1,
			}).addTo(m)
			points.push([origin.lat, origin.lng])
		}

		// frame Metro Detroit; Grand Rapids stays a pin off to the west unless it's the only match
		const detroit = L.latLng(42.42, -83.12)
		const near = origin
			? points
			: points.filter((p) => detroit.distanceTo(p) < 70_000)
		const frame = near.length ? near : points
		if (frame.length === 1) m.flyTo(frame[0], 13, { duration: 0.8 })
		else if (frame.length)
			m.flyToBounds(L.latLngBounds(frame), {
				padding: [50, 50],
				maxZoom: 13,
				duration: 0.8,
			})
	}, [locations, origin, orderLabel, fallbackOrderUrl])

	// highlight + fly to the selected store
	useEffect(() => {
		markers.current.forEach(({ marker, label }, id) => {
			marker.setIcon(pin(label, id === active))
			marker.setZIndexOffset(id === active ? 1000 : 0)
		})
		const hit = active && markers.current.get(active)
		if (hit && map.current) {
			map.current.flyTo(
				hit.marker.getLatLng(),
				Math.max(map.current.getZoom(), 13),
				{ duration: 0.7 },
			)
			hit.marker.openPopup()
		}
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
