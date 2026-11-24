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
import { getMenu, isMenu, MENU_COPY, MENUS } from '../data'
import MenuView from '../menu-view'

type Props = PageProps<'/menu/[menu]'>

export default async function Page({ params }: Props) {
	const { menu } = await params
	if (!isMenu(menu)) notFound()

	const { isEnabled } = await draftMode()
	if (isEnabled || dev) {
		return (
			<Suspense fallback={<Loading className="section" />}>
				<Dynamic menu={menu} />
			</Suspense>
		)
	}
	return <Cached menu={menu} perspective="published" stega={false} />
}

async function Dynamic({ menu }: { menu: MenuKey }) {
	const options = await getDynamicFetchOptions()
	return <Cached menu={menu} {...options} />
}

async function Cached({ menu, ...options }: { menu: MenuKey } & DynamicFetchOptions) {
	'use cache'
	const categories = await getMenu({ menu, ...options })
	return <MenuView menu={menu} categories={categories} />
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { menu } = await params
	if (!isMenu(menu)) return {}
	const { title, description } = MENU_COPY[menu]
	return {
		title,
		description,
		alternates: { canonical: `/menu/${menu}` },
		openGraph: { title, description, url: `/menu/${menu}` },
	}
}

export function generateStaticParams() {
	return MENUS.map((menu) => ({ menu }))
}
