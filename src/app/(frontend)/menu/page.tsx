import type { Metadata } from 'next'
import Link from 'next/link'
import MenuRedirect from '@/ui/menu/menu-redirect'

/**
 * /menu has no content of its own: each menu has its page (/menu/fried, /menu/fresh).
 * The redirect runs in the browser because older links use /menu#fresh-market, and a
 * #fragment never reaches the server (a server redirect lands those on the fried menu).
 */
export const metadata: Metadata = {
	title: 'Menu',
	alternates: { canonical: '/menu/fried' },
	robots: { index: false, follow: true },
}

export default function Page() {
	return (
		<div className="grid min-h-[50vh] place-items-center p-8 text-center">
			<MenuRedirect />
			<p>
				<Link href="/menu/fried">Fried menu</Link> · <Link href="/menu/fresh">Fresh Market menu</Link>
			</p>
		</div>
	)
}
