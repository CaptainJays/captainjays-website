import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import type { MenuKey } from '@/lib/brand'
import { dev } from '@/lib/env'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import Loading from '@/ui/loading'
import { getMenu, isMenu, MENU_COPY, MENUS } from '../../data'
import MenuView from '../../menu-view'

type Props = PageProps<'/menu/[menu]/[category]'>

export default async function Page({ params }: Props) {
	const { menu, category } = await params
	if (!isMenu(menu)) notFound()

	const { isEnabled } = await draftMode()
	if (isEnabled || dev) {
		return (
			<Suspense fallback={<Loading className="section" />}>
				<Dynamic menu={menu} category={category} />
			</Suspense>
		)
	}
	return <Cached menu={menu} category={category} perspective="published" stega={false} />
}

async function Dynamic({ menu, category }: { menu: MenuKey; category: string }) {
	const options = await getDynamicFetchOptions()
	return <Cached menu={menu} category={category} {...options} />
}

async function Cached({
	menu,
	category,
	...options
}: { menu: MenuKey; category: string } & DynamicFetchOptions) {
	'use cache'
	const categories = await getMenu({ menu, ...options })
	const current = categories.find((c) => c.slug === category)
	if (!current) notFound()
	return <MenuView menu={menu} categories={categories} current={current} />
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { menu, category } = await params
	if (!isMenu(menu)) return {}
	const categories = await getMenu({ menu, perspective: 'published', stega: false })
	const current = categories.find((c) => c.slug === category)
	if (!current) return {}

	const names = current.items
		?.slice(0, 4)
		.map((i) => i.title)
		.join(', ')
	const title = `${current.title} — ${MENU_COPY[menu].title}`
	const description =
		current.blurb ||
		`${current.title} at Captain Jay’s Fish & Chicken${names ? `: ${names} and more` : ''}. Order pickup or delivery in Metro Detroit and Grand Rapids.`

	return {
		title,
		description,
		alternates: { canonical: `/menu/${menu}/${category}` },
		openGraph: { title, description, url: `/menu/${menu}/${category}` },
	}
}

export async function generateStaticParams() {
	const all = await Promise.all(
		MENUS.map(async (menu) =>
			(await getMenu({ menu, perspective: 'published', stega: false })).map((c) => ({
				menu,
				category: c.slug,
			})),
		),
	)
	return all.flat()
}
