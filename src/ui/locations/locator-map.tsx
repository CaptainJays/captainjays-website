'use client'

import 'maplibre-gl/dist/maplibre-gl.css'
import './map.css'
import maplibregl from 'maplibre-gl'
import { useEffect, useRef } from 'react'
import { addressLine, type LocationSummary } from '@/lib/locations'

/**
 * Vector map (MapLibre GL + OpenFreeMap tiles: free, no key, commercial use OK).
 * The base style is recoloured into the site palette: cream land, soft royal water,
 * white roads, so the red store pins carry the colour.
 */
const STYLE = 'https://tiles.openfreemap.org/styles/positron'

const PALETTE: Record<string, Record<string, string>> = {
	background: { 'background-color': '#f6efdf' },
	landuse_residential: { 'fill-color': '#efe6d1' },
	park: { 'fill-color': '#dde8cb' },
	landcover_wood: { 'fill-color': '#dfe8cc' },
	water: { 'fill-color': '#bccbef' },
	waterway: { 'line-color': '#bccbef' },
	building: { 'fill-color': '#e6dcc6' },
	highway_minor: { 'line-color': '#ffffff' },
	highway_major_casing: { 'line-color': '#e3d6b8' },
	highway_major_inner: { 'line-color': '#ffffff' },
	highway_motorway_casing: { 'line-color': '#e0cfa6' },
	highway_motorway_inner: { 'line-color': '#fff6dc' },
	highway_motorway_bridge_casing: { 'line-color': '#e0cfa6' },
	highway_motorway_bridge_inner: { 'line-color': '#fff6dc' },
}

const LABEL = { 'text-color': '#3d3f66', 'text-halo-color': '#f6efdf' }

const DETROIT: [number, number] = [-83.12, 42.42]

const escape = (s?: string | null) => (s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function pinElement(label: string) {
	const el = document.createElement('div')
	el.className = 'cj-pin-hit'
	el.setAttribute('aria-hidden', 'true') // the list is the keyboard/screen-reader equivalent
	el.innerHTML = `<div class="cj-pin"><span>${escape(label)}</span></div>`
	return el
}

export default function LocatorMap({
	locations,
	active,
	origin,
	onSelect,
	orderLabel,
	fallbackOrderUrl,
	orderFor,
}: {
	locations: LocationSummary[]
	active: string | null
	origin: { lat: number; lng: number } | null
	onSelect: (id: string) => void
	orderLabel: string
	fallbackOrderUrl: string
	/** per-store button for the popup (label, link, new tab); defaults to orderLabel → the store's order URL */
	orderFor?: (l: LocationSummary) => { href: string; label: string; external?: boolean }
}) {
	const el = useRef<HTMLDivElement>(null)
	const map = useRef<maplibregl.Map | null>(null)
	const markers = useRef(new Map<string, maplibregl.Marker>())
	const me = useRef<maplibregl.Marker | null>(null)
	const select = useRef(onSelect)
	select.current = onSelect

	useEffect(() => {
		if (!el.current || map.current) return
		const m = new maplibregl.Map({
			container: el.current,
			style: STYLE,
			center: DETROIT,
			zoom: 9.6,
			attributionControl: { compact: true },
			dragRotate: false,
			pitchWithRotate: false,
		})
		m.touchZoomRotate.disableRotation()
		m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')
		// keep the map credits folded into the (i) button; open they cover the map on phones
		m.once('load', () =>
			el.current?.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'),
		)
		m.on('style.load', () => {
			for (const layer of m.getStyle().layers ?? []) {
				const paint = PALETTE[layer.id]
				if (paint) for (const [k, v] of Object.entries(paint)) m.setPaintProperty(layer.id, k, v)
				if (layer.type === 'symbol' && layer.id.startsWith('label_')) {
					for (const [k, v] of Object.entries(LABEL)) m.setPaintProperty(layer.id, k, v)
				}
			}
		})
		map.current = m
		return () => {
			m.remove()
			map.current = null
		}
	}, [])

	// markers follow the filtered list
	useEffect(() => {
		const m = map.current
		if (!m) return
		markers.current.forEach((mk) => mk.remove())
		markers.current.clear()

		const bounds = new maplibregl.LngLatBounds()
		const near = new maplibregl.LngLatBounds()
		let nearCount = 0
		const detroit = new maplibregl.LngLat(...DETROIT)

		for (const l of locations) {
			if (!l.geo?.lat || !l.geo?.lng) continue
			const at = new maplibregl.LngLat(l.geo.lng, l.geo.lat)
			const href = l.orderUrl || fallbackOrderUrl
			const order = orderFor?.(l) ?? { href, label: orderLabel, external: /^https?:/i.test(href) }
			const elm = pinElement(l.storeNumber ?? '•')
			elm.addEventListener('click', (e) => {
				e.stopPropagation()
				select.current(l._id)
			})
			const popup = new maplibregl.Popup({ closeButton: false, focusAfterOpen: false, offset: [0, -46], maxWidth: '260px' }).setHTML(
				`<div class="cj-pop"><strong>${escape(l.title)}</strong><span>${escape(addressLine(l))}</span><a class="cj-pop-order" href="${escape(order.href)}"${order.external ? ' target="_blank" rel="noopener"' : ''}>${escape(order.label)}</a><a href="/locations/${escape(l.slug)}">Store info</a></div>`,
			)
			const marker = new maplibregl.Marker({ element: elm, anchor: 'bottom' }).setLngLat(at).setPopup(popup).addTo(m)
			markers.current.set(l._id, marker)
			bounds.extend(at)
			// frame Metro Detroit; Grand Rapids stays off to the west unless it's the only match
			if (detroit.distanceTo(at) < 70_000) {
				near.extend(at)
				nearCount++
			}
		}

		me.current?.remove()
		me.current = null
		if (origin) {
			const dot = document.createElement('div')
			dot.className = 'cj-me'
			me.current = new maplibregl.Marker({ element: dot }).setLngLat([origin.lng, origin.lat]).addTo(m)
			bounds.extend([origin.lng, origin.lat])
		}

		const frame = origin || !nearCount ? bounds : near
		if (frame.isEmpty()) return
		const duration = reduced() ? 0 : 900
		const sw = frame.getSouthWest()
		const ne = frame.getNorthEast()
		if (sw.lng === ne.lng && sw.lat === ne.lat) m.flyTo({ center: sw, zoom: 13, duration })
		else m.fitBounds(frame, { padding: 70, maxZoom: 13, duration })
	}, [locations, origin, orderLabel, fallbackOrderUrl, orderFor])

	// highlight + fly to the selected store
	useEffect(() => {
		markers.current.forEach((mk, id) => {
			const on = id === active
			mk.getElement().querySelector('.cj-pin')?.classList.toggle('is-active', on)
			mk.getElement().style.zIndex = on ? '10' : ''
			if (!on && mk.getPopup()?.isOpen()) mk.togglePopup()
		})
		const hit = active ? markers.current.get(active) : undefined
		const m = map.current
		if (hit && m) {
			m.flyTo({ center: hit.getLngLat(), zoom: Math.max(m.getZoom(), 13), duration: reduced() ? 0 : 800 })
			if (!hit.getPopup()?.isOpen()) hit.togglePopup()
		}
	}, [active, locations])

	return <div ref={el} className="size-full" role="region" aria-label="Map of Captain Jay's locations" />
}
