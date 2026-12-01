'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Old links (nav, footer, bookmarks) point at /menu#fresh-market, which used to open a side panel.
 * The Fresh Market menu is its own page now, so send those visitors there.
 */
export default function FreshHashRedirect() {
	const router = useRouter()
	useEffect(() => {
		if (window.location.hash === '#fresh-market') router.replace('/menu/fresh')
	}, [router])
	return null
}
