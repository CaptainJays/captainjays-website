import type { Metadata } from 'next'
import { MENUS } from '@/content/menu'
import MenuLanding from '@/ui/menu/menu-landing'
import MenuSchema from '@/ui/menu/menu-schema'

export const metadata: Metadata = {
	title: 'Menu — Fried & Fresh Market',
	description:
		'The full Captain Jay’s Fish & Chicken menu: wing dings, whole wings, jumbo tenders, catfish, perch, whiting, shrimp, combos, family orders, sides and desserts, plus fresh fish, shrimp and chicken by the piece.',
	alternates: { canonical: '/menu' },
}

export default function Page() {
	return (
		<>
			<MenuLanding menuKey="fried" />
			<MenuSchema menu={MENUS.fried} path="/menu" />
		</>
	)
}
