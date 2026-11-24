import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { DynamicFetchOptions } from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import Wordmark from './brand/wordmark'
import Img from './img'

export default async function ({
	variant: style = 'default',
	className,
	perspective,
	stega,
}: {
	variant?: 'default' | 'light' | 'dark'
	className?: string
} & DynamicFetchOptions) {
	const site = await getSite({ perspective, stega })
	const logo = site?.logo?.image?.[style]

	return (
		<Link
			href="/"
			className={cn('logo text-foreground inline-block font-bold no-underline', className)}
			aria-label={`${site?.title || "Captain Jay's Fish & Chicken"} home`}
		>
			{logo ? (
				<Img
					image={logo}
					width={100}
					className="inline-block h-full w-auto object-contain"
					alt={site?.title ?? ''}
				/>
			) : (
				<Wordmark tone={style === 'light' ? 'light' : 'dark'} />
			)}
		</Link>
	)
}
