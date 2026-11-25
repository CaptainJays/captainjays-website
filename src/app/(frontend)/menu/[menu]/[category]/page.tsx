import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isMenuKey, MENU_KEYS, MENUS } from '@/content/menu'
import CategoryView from '@/ui/menu/category-view'

type Props = PageProps<'/menu/[menu]/[category]'>

export default async function Page({ params }: Props) {
	const { menu, category } = await params
	const cat = isMenuKey(menu) ? MENUS[menu].categories.find((c) => c.id === category) : undefined
	if (!isMenuKey(menu) || !cat) notFound()
	return <CategoryView menuKey={menu} cat={cat} />
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { menu, category } = await params
	if (!isMenuKey(menu)) return {}
	const cat = MENUS[menu].categories.find((c) => c.id === category)
	if (!cat) return {}
	const names = cat.items.slice(0, 4).map((i) => i.name).join(', ')
	const title = `${cat.title} — ${MENUS[menu].title}`
	const description = `${cat.title} at Captain Jay’s Fish & Chicken: ${names} and more. Order pickup in Metro Detroit and Grand Rapids.`
	return {
		title,
		description,
		alternates: { canonical: `/menu/${menu}/${category}` },
		openGraph: { title, description, url: `/menu/${menu}/${category}` },
	}
}

export function generateStaticParams() {
	return MENU_KEYS.flatMap((menu) => MENUS[menu].categories.map((c) => ({ menu, category: c.id })))
}
