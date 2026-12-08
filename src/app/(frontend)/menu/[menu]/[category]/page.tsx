import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { isMenuKey } from '@/content/menu'
import { getMenus } from '@/content/menu/source'
import CategoryView from '@/ui/menu/category-view'

type Props = PageProps<'/menu/[menu]/[category]'>

export default async function Page({ params }: Props) {
	const { menu, category } = await params
	if (!isMenuKey(menu)) notFound()
	// the Fresh Market menu is one board, no category pages
	if (menu === 'fresh') permanentRedirect('/menu/fresh')
	const menus = await getMenus()
	const cat = menus[menu].categories.find((c) => c.id === category)
	if (!cat) notFound()
	return <CategoryView menuKey={menu} cat={cat} menus={menus} />
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { menu, category } = await params
	if (!isMenuKey(menu)) return {}
	const menus = await getMenus()
	const cat = menus[menu].categories.find((c) => c.id === category)
	if (!cat) return {}
	const names = cat.items
		.slice(0, 4)
		.map((i) => i.name)
		.join(', ')
	const title = `${cat.title} — ${menus[menu].title}`
	const description = `${cat.title} at Captain Jay’s Fish & Chicken: ${names} and more. Order pickup in Metro Detroit and Grand Rapids.`
	return {
		title,
		description,
		alternates: { canonical: `/menu/${menu}/${category}` },
		openGraph: { title, description, url: `/menu/${menu}/${category}` },
	}
}

export async function generateStaticParams() {
	const menus = await getMenus()
	return menus.fried.categories.map((c) => ({ menu: 'fried', category: c.id }))
}
