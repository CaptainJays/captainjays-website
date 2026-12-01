'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

/** /menu → the right menu page, honouring old /menu#fresh-market links. */
export default function MenuRedirect() {
	const router = useRouter()
	useEffect(() => {
		router.replace(/^#fresh/.test(window.location.hash) ? '/menu/fresh' : '/menu/fried')
	}, [router])
	return null
}
