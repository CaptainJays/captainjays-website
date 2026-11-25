import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isMenuKey, MENU_KEYS, MENUS } from '@/content/menu'
import MenuExplorer from '@/ui/menu/menu-explorer'
import MenuSchema from '@/ui/menu/menu-schema'

type Props = PageProps<'/menu/[menu]'>

export default async function Page({ params }: Props) {
	const { menu } = await params
	if (!isMenuKey(menu)) notFound()
	return (
		<>
			<MenuExplorer initialMenu={menu} />
			<MenuSchema menu={MENUS[menu]} path={`/menu/${menu}`} />
		</>
	)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { menu } = await params
	if (!isMenuKey(menu)) return {}
	const { title, description } = MENUS[menu]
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
