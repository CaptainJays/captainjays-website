'use client'

import { useEffect, useState } from 'react'

export type SavedStore = { slug: string; name: string; orderUrl: string; storeNumber?: string | null }

const KEY = 'cj-store'
const EVENT = 'cj-store-change'

export function readSavedStore(): SavedStore | null {
	try {
		const raw = localStorage.getItem(KEY)
		return raw ? (JSON.parse(raw) as SavedStore) : null
	} catch {
		return null
	}
}

export function saveStore(store: SavedStore | null) {
	try {
		if (store) localStorage.setItem(KEY, JSON.stringify(store))
		else localStorage.removeItem(KEY)
		window.dispatchEvent(new Event(EVENT))
	} catch {}
}

export function useSavedStore() {
	const [store, setStore] = useState<SavedStore | null>(null)
	useEffect(() => {
		const sync = () => setStore(readSavedStore())
		sync()
		window.addEventListener(EVENT, sync)
		window.addEventListener('storage', sync)
		return () => {
			window.removeEventListener(EVENT, sync)
			window.removeEventListener('storage', sync)
		}
	}, [])
	return store
}
