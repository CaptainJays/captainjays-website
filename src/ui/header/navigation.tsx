import { cn } from '@/lib/utils'
import type { DynamicFetchOptions } from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { LinkList, Megamenu as MegamenuType } from '@/sanity/types'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Dropdown from './dropdown'
import Megamenu from './megamenu'
import Link from 'next/link'
import { NAV } from '@/content/site'

const topLevelClassName = cn(
	'grid md:place-content-center md:text-center leading-tight font-bold py-3 md:py-2 md:px-3.5 md:rounded-full max-md:text-2xl max-md:font-display max-md:uppercase max-md:border-b max-md:border-stroke',
)

export default async function ({ perspective, stega }: DynamicFetchOptions) {
	const site = await getSite({ perspective, stega })

	return (
		<nav className="flex items-stretch gap-x-1 [grid-area:navigation] max-md:my-4 max-md:flex-col md:justify-center">
			{!site?.header?.items?.length &&
				NAV.map((item) => (
					<Link key={item.href} href={item.href} className={cn(topLevelClassName, 'text-current no-underline hover:bg-brand/8 hover:text-brand')}>
						{item.label}
					</Link>
				))}
			{site?.header?.items?.map((item, i) => {
				switch (item._type) {
					case 'link':
						return (
							<SanityLink
								link={item as SanityLinkType}
								className={cn(
									topLevelClassName,
									'text-current no-underline hover:bg-brand/8 hover:text-brand',
								)}
								key={`${item._key}-${i}`}
							/>
						)

					case 'link.list':
						return (
							<Dropdown
								key={`${item._key}-${i}`}
								{...(item as LinkList & { _key: string })}
								summaryClassName={topLevelClassName}
							/>
						)

					case 'megamenu':
						return (
							<Megamenu
								key={`${item._key}-${i}`}
								{...(item as MegamenuType)}
								summaryClassName={topLevelClassName}
							/>
						)

					default:
						return null
				}
			})}
		</nav>
	)
}
