import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isMenuKey, MENU_KEYS } from '@/content/menu'
import { getMenus } from '@/content/menu/source'
import MenuLanding from '@/ui/menu/menu-landing'
import MenuSchema from '@/ui/menu/menu-schema'

type Props = PageProps<'/menu/[menu]'>

export default async function Page({ params }: Props) {
	const { menu } = await params
	if (!isMenuKey(menu)) notFound()
	const menus = await getMenus()
	return (
		<>
			<MenuLanding menuKey={menu} menus={menus} />
			<MenuSchema menu={menus[menu]} path={`/menu/${menu}`} />
		</>
	)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { menu } = await params
	if (!isMenuKey(menu)) return {}
	const { title, description } = (await getMenus())[menu]
	return {
		title,
		description,
		alternates: { canonical: `/menu/${menu}` },
		openGraph: { title, description, url: `/menu/${menu}` },
	}
}

export function generateStaticParams() {
	return MENU_KEYS.map((menu) => ({ menu }))
}
